/*
 * The Circuit Lab Telegram bot. It opens the app's sections as a Telegram
 * Mini App (the circuit board, the ready projects, the physicists and the
 * drone game) and answers a few commands by itself, such as a random
 * physics law with its formula.
 *
 * No packages needed: Node 22.18 or newer (it reads the app's TypeScript
 * data files directly). Settings come from telegram-bot/.env:
 *   BOT_TOKEN   the token @BotFather gave you
 *   WEBAPP_URL  the app's public https:// address, e.g. https://example.github.io/circuit-lab/
 */

import { LAWS, SCIENTISTS, formatValue, startValues } from '../src/sections/physics/laws.ts'
import { uzSections } from '../src/i18n/sections/uz.ts'

try {
  process.loadEnvFile(new URL('.env', import.meta.url))
} catch {
  // no .env file: the settings may come from the environment itself
}

const TOKEN = process.env.BOT_TOKEN
const WEBAPP_URL = process.env.WEBAPP_URL
if (!TOKEN || !WEBAPP_URL) {
  console.error('BOT_TOKEN va WEBAPP_URL kerak: telegram-bot/.env faylini to‘ldiring (.env.example ga qarang).')
  process.exit(1)
}
if (!WEBAPP_URL.startsWith('https://')) {
  console.error('WEBAPP_URL https:// bilan boshlanishi kerak: Telegram Mini App faqat HTTPS manzilda ochiladi.')
  process.exit(1)
}

const book = uzSections

/** The address of one section, opened inside Telegram. */
function link(page) {
  const url = new URL(WEBAPP_URL)
  url.searchParams.set('tg', '1')
  url.searchParams.set('page', page)
  url.hash = ''
  return url.toString()
}

async function api(method, body = {}) {
  const response = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json()
  if (!data.ok) throw new Error(`${method}: ${data.description}`)
  return data.result
}

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const SECTIONS = [
  { page: 'board', text: '⚡ Elektr zanjiri taxtasi' },
  { page: 'projects', text: `🧩 ${book.labs.projects.name}` },
  { page: 'physics', text: `🔭 ${book.labs.physics.name}` },
  { page: 'drone', text: `🚁 ${book.labs.drone.name}` },
]

const button = (page, text) => ({ text, web_app: { url: link(page) } })
const menu = () => ({ inline_keyboard: SECTIONS.map((s) => [button(s.page, s.text)]) })

const year = (y) => (y < 0 ? book.physics.bc(-y) : String(y))

/** One law as a message: its name, the scientist, the formula, what it says and an example answer. */
function lawMessage(law) {
  const texts = book.physics.lawTexts[law.id]
  const scientist = SCIENTISTS.find((s) => s.id === law.scientist)
  const person = book.physics.scientists[law.scientist]
  const values = startValues(law)
  const given = law.vars.map((v) => `${v.sym} = ${formatValue(values[v.key])}${v.unit ? ' ' + v.unit : ''}`).join(', ')
  const answer = law.solve(values)
  return [
    `📐 <b>${escape(texts.name)}</b>`,
    `👤 ${escape(person.name)} (${escape(year(scientist.born))} – ${escape(year(scientist.died))})`,
    '',
    `<code>${escape(law.formula)}</code>`,
    '',
    escape(texts.statement),
    '',
    `🌍 <i>${escape(book.physics.example)}:</i> ${escape(texts.example)}`,
    '',
    `🧮 <i>Misol:</i> ${escape(given)} → <b>${escape(law.result.sym)} = ${escape(formatValue(answer))} ${escape(law.result.unit)}</b>`,
  ].join('\n')
}

function scientistsMessage() {
  const lines = SCIENTISTS.map((s) => {
    const person = book.physics.scientists[s.id]
    const count = LAWS.filter((l) => l.scientist === s.id).length
    return `• <b>${escape(person.name)}</b> — ${escape(year(s.born))}–${escape(year(s.died))}, ${escape(person.country)} (${count})`
  })
  return [`🔭 <b>${escape(book.physics.title)}</b>`, '', ...lines].join('\n')
}

const WELCOME = [
  '👋 <b>Salom! Bu Circuit Lab — elektronika va fizika laboratoriyasi.</b>',
  '',
  '⚡ Taxtada haqiqiy qurilmalardan elektr zanjirlarini yig‘ing',
  `🧩 ${escape(book.labs.projects.hint)}`,
  `🔭 ${escape(book.labs.physics.hint)}`,
  `🚁 ${escape(book.labs.drone.hint)}`,
  '',
  'Pastdagi tugmalardan birini bosing:',
].join('\n')

const HELP = [
  '<b>Buyruqlar</b>',
  '/start — bosh menyu',
  '/taxta — elektr zanjiri taxtasi',
  '/loyihalar — tayyor loyihalar',
  '/fizika — fizika olimlari va qonunlari',
  '/dron — dron uchirish o‘yini',
  '/qonun — tasodifiy fizika qonuni',
  '/olimlar — barcha olimlar ro‘yxati',
].join('\n')

const COMMANDS = [
  { command: 'start', description: 'Bosh menyu' },
  { command: 'taxta', description: 'Elektr zanjiri taxtasi' },
  { command: 'loyihalar', description: 'Tayyor loyihalar' },
  { command: 'fizika', description: 'Fizika olimlari va qonunlari' },
  { command: 'dron', description: 'Dron uchirish o‘yini' },
  { command: 'qonun', description: 'Tasodifiy fizika qonuni' },
  { command: 'olimlar', description: 'Olimlar ro‘yxati' },
  { command: 'yordam', description: 'Yordam' },
]

const send = (chat, text, keyboard) =>
  api('sendMessage', { chat_id: chat, text, parse_mode: 'HTML', reply_markup: keyboard, link_preview_options: { is_disabled: true } })

async function handle(message) {
  const chat = message.chat.id
  const command = (message.text ?? '').trim().split(/[\s@]/)[0].toLowerCase()
  switch (command) {
    case '/start':
      return send(chat, WELCOME, menu())
    case '/taxta':
      return send(chat, '⚡ Elektr zanjiri taxtasi:', { inline_keyboard: [[button('board', 'Taxtani ochish')]] })
    case '/loyihalar':
      return send(chat, `🧩 ${escape(book.labs.projects.hint)}`, { inline_keyboard: [[button('projects', book.labs.projects.name)]] })
    case '/fizika':
      return send(chat, `🔭 ${escape(book.physics.intro)}`, { inline_keyboard: [[button('physics', book.labs.physics.name)]] })
    case '/dron':
      return send(chat, `🚁 ${escape(book.drone.intro)}`, { inline_keyboard: [[button('drone', book.drone.start)]] })
    case '/qonun': {
      const law = LAWS[Math.floor(Math.random() * LAWS.length)]
      return send(chat, lawMessage(law), {
        inline_keyboard: [[{ text: '🔁 Yana bitta', callback_data: 'law' }], [button('physics', `🧮 ${book.physics.calculate}`)]],
      })
    }
    case '/olimlar':
      return send(chat, scientistsMessage(), { inline_keyboard: [[button('physics', book.labs.physics.name)]] })
    case '/yordam':
    case '/help':
      return send(chat, HELP, menu())
    default:
      return send(chat, `Bo‘limni tanlang yoki /yordam deb yozing.`, menu())
  }
}

async function handleCallback(query) {
  await api('answerCallbackQuery', { callback_query_id: query.id })
  if (query.data === 'law' && query.message) {
    const law = LAWS[Math.floor(Math.random() * LAWS.length)]
    await send(query.message.chat.id, lawMessage(law), {
      inline_keyboard: [[{ text: '🔁 Yana bitta', callback_data: 'law' }], [button('physics', `🧮 ${book.physics.calculate}`)]],
    })
  }
}

async function setup() {
  const me = await api('getMe')
  await api('setMyCommands', { commands: COMMANDS })
  // the button next to the message box opens the app at once
  await api('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Ochish', web_app: { url: link('board') } } })
  await api('setMyDescription', {
    description: 'Elektr zanjirlarini yig‘ing, tayyor loyihalarni oching, fizika qonunlarini hisoblang va haqiqiy fizikali dronni uchiring.',
  }).catch(() => {})
  console.log(`@${me.username} ishga tushdi. Ilova manzili: ${WEBAPP_URL}`)
}

async function poll() {
  let offset = 0
  for (;;) {
    try {
      const updates = await api('getUpdates', { offset, timeout: 50, allowed_updates: ['message', 'callback_query'] })
      for (const update of updates) {
        offset = update.update_id + 1
        try {
          if (update.message?.text) await handle(update.message)
          else if (update.callback_query) await handleCallback(update.callback_query)
        } catch (error) {
          console.error('Xabarni qayta ishlashda xato:', error.message)
        }
      }
    } catch (error) {
      console.error('Telegram bilan aloqa uzildi, 5 soniyadan keyin qayta urinaman:', error.message)
      await new Promise((r) => setTimeout(r, 5000))
    }
  }
}

await setup()
await poll()
