/*
 * Opening the app inside Telegram, as a Mini App from the bot. The bot links
 * to `?page=drone` (or projects, physics, board); Telegram adds its launch
 * data after a `#`. The Telegram script reads that data first, then the page
 * is moved to the section's own address. Outside Telegram nothing happens.
 */

type TelegramWebApp = {
  ready: () => void
  expand: () => void
  disableVerticalSwipes?: () => void
  setHeaderColor?: (color: string) => void
  colorScheme?: 'light' | 'dark'
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp }
  }
}

const PAGES: Record<string, string> = {
  board: '#/',
  projects: '#/projects',
  physics: '#/physics',
  drone: '#/drone',
  power: '#/power',
  hydraulics: '#/hydraulics',
  telecom: '#/telecom',
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`could not load ${src}`))
    document.head.appendChild(script)
  })
}

/** Gets the page ready when it was opened from the Telegram bot; resolves at once otherwise. */
export async function startInTelegram() {
  const params = new URLSearchParams(window.location.search)
  const fromTelegram = params.has('tg') || window.location.hash.includes('tgWebApp')
  if (!fromTelegram) return

  // the script is only fetched inside Telegram, and the app still starts if it cannot be reached
  await Promise.race([loadScript('https://telegram.org/js/telegram-web-app.js'), new Promise((r) => setTimeout(r, 2500))]).catch(() => {})
  const app = window.Telegram?.WebApp
  if (app) {
    app.ready()
    app.expand()
    // the drone's touch sticks must not close the app with a swipe down
    app.disableVerticalSwipes?.()
  }

  const page = PAGES[params.get('page') ?? '']
  if (page) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${page}`)
}
