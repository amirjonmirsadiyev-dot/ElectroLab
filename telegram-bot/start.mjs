/*
 * `npm run telegram` starts the bot with the app on GitHub Pages
 * (SITE below): nothing else has to run on this computer.
 *
 * `npm run telegram:local` tries this computer's own build instead:
 * 1. builds the app,
 * 2. serves the build on http://127.0.0.1:5173,
 * 3. opens a temporary https address for it with a Cloudflare quick tunnel,
 * 4. writes that address into telegram-bot/.env as WEBAPP_URL,
 * 5. starts the bot.
 *
 * Ctrl+C stops all of them. Everything stops too when the computer sleeps or
 * shuts down; run the command again afterwards (the address will be new).
 */

import { spawn, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ENV = path.join(ROOT, 'telegram-bot', '.env')
const PORT = 5173
const windows = process.platform === 'win32'
// the app on the internet: every push to main updates it (.github/workflows/deploy.yml)
const SITE = 'https://amirjonmirsadiyev-dot.github.io/ElectroLab/'
const LOCAL = process.argv.includes('--local')

const say = (text) => console.log(`\x1b[36m[telegram]\x1b[0m ${text}`)
const fail = (text) => {
  console.error(`\x1b[31m[telegram]\x1b[0m ${text}`)
  stopAll()
  process.exit(1)
}

const children = []
function stopAll() {
  for (const child of children) {
    if (child.exitCode !== null) continue
    // on Windows a shell's children survive a plain kill
    if (windows) spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
    else child.kill('SIGTERM')
  }
}
process.on('SIGINT', () => {
  say('To‘xtatilmoqda…')
  stopAll()
  process.exit(0)
})

function portFree(port) {
  return new Promise((resolve) => {
    const server = createServer()
    server.once('error', () => resolve(false))
    server.once('listening', () => server.close(() => resolve(true)))
    server.listen(port, '127.0.0.1')
  })
}

function findCloudflared() {
  const known = ['C:\\Program Files (x86)\\cloudflared\\cloudflared.exe', 'C:\\Program Files\\cloudflared\\cloudflared.exe']
  for (const file of known) if (existsSync(file)) return file
  const probe = spawnSync(windows ? 'where' : 'which', ['cloudflared'], { encoding: 'utf8' })
  return probe.status === 0 ? probe.stdout.split(/\r?\n/)[0].trim() : null
}

// ---- checks before starting anything ----

if (!existsSync(ENV)) fail('telegram-bot/.env topilmadi. .env.example dan nusxa olib, BOT_TOKEN ni yozing.')
if (!/^BOT_TOKEN=\d+:[\w-]{30,}/m.test(readFileSync(ENV, 'utf8'))) fail('telegram-bot/.env da BOT_TOKEN to‘ldirilmagan.')
if (LOCAL && !(await portFree(PORT))) fail(`${PORT}-port band: bot allaqachon ishlayotgan bo‘lishi mumkin. Avvalgi oynada Ctrl+C bosing yoki kompyuterni qayta yoqing.`)
const cloudflared = LOCAL ? findCloudflared() : 'unused'
if (!cloudflared) fail('cloudflared topilmadi. O‘rnatish: winget install --id Cloudflare.cloudflared')

// ---- 1-3. this computer's build behind a tunnel (only with --local) ----

const url = LOCAL ? await localSite() : SITE

async function localSite() {

  say('1/4 Ilova yig‘ilmoqda (npm run build)…')
  const build = spawnSync('npm run build', { cwd: ROOT, stdio: 'inherit', shell: true })
  if (build.status !== 0) fail('Build xato bilan tugadi, yuqoridagi xabarga qarang.')

  // ---- 2. serve the build ----

  say(`2/4 Ilova http://127.0.0.1:${PORT} da ochilmoqda…`)
  const preview = spawn(`npx vite preview --host 127.0.0.1 --port ${PORT} --strictPort`, {
    cwd: ROOT,
    shell: true,
    stdio: 'ignore',
  })
  children.push(preview)
  preview.on('exit', (code) => code !== null && code !== 0 && fail('Ilova serveri to‘xtab qoldi.'))

  // ---- 3. the tunnel ----

  say('3/4 Vaqtinchalik https manzil ochilmoqda (Cloudflare)…')
  const tunnel = spawn(cloudflared, ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${PORT}`], { cwd: ROOT })
  children.push(tunnel)
  const url = await new Promise((resolve) => {
    let log = ''
    const timer = setTimeout(() => fail(`Tunnel manzil bermadi. Internet bormi?\n${log.slice(-800)}`), 60000)
    const read = (chunk) => {
      log += chunk
      const match = log.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)
      if (match) {
        clearTimeout(timer)
        resolve(match[0] + '/')
      }
    }
    tunnel.stdout.on('data', read)
    tunnel.stderr.on('data', read)
  })
  tunnel.on('exit', () => fail('Tunnel uzilib qoldi.'))

  // a new quick tunnel takes a few seconds before its address answers
  for (let i = 0; i < 30; i++) {
    try {
      if ((await fetch(url)).ok) break
    } catch {
      // not ready yet
    }
    await new Promise((r) => setTimeout(r, 2000))
  }
  return url
}

const env = readFileSync(ENV, 'utf8')
writeFileSync(ENV, /^WEBAPP_URL=.*$/m.test(env) ? env.replace(/^WEBAPP_URL=.*$/m, `WEBAPP_URL=${url}`) : `${env.trimEnd()}\nWEBAPP_URL=${url}\n`)

// ---- 4. the bot ----

say(`${LOCAL ? '4/4 ' : ''}Bot ishga tushmoqda. Ilova manzili: ${url}`)
const bot = spawn(process.execPath, [path.join(ROOT, 'telegram-bot', 'bot.mjs')], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, WEBAPP_URL: url },
})
children.push(bot)
bot.on('exit', (code) => fail(`Bot to‘xtab qoldi (kod ${code}).`))
say('Hammasi ishlayapti. Telegram’da botni oching. To‘xtatish uchun shu oynada Ctrl+C bosing.')
