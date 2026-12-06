import type { PipelineBook } from './types'

const code = (text: string) => `“${text}”`

/** Uzbek (O‘zbekcha) */
export const uzPipeline: PipelineBook = {
  title: 'Quvurlar laboratoriyasi',
  workflow: 'Ish jarayoni',
  list: (items) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} va ${items.at(-1)}`),
  examples: {
    circuitlab: {
      name: 'Elektr zanjiri laboratoriyasi: tekshirish, reliz, nashr',
      description: 'Bu sayt nashr qilinadigan haqiqiy ish jarayoni',
    },
    node: { name: 'Node.js CI', description: 'Lint va test matritsasi yonma-yon, keyin bitta yig‘ish' },
    pull: { name: 'Pull request tekshiruvlari', description: 'Bir vaqtda uchta tekshiruv, keyin namuna sayt' },
    docker: { name: 'Yig‘ish va joylash', description: 'Docker obrazi, staging, so‘ng tasdiq bilan production' },
    release: { name: 'Teg bo‘yicha reliz', description: 'Uchta tizim uchun yig‘ish, nashr qilish, jamoaga xabar berish' },
  },
  yours: 'Sizning ish jarayoningiz',
  controls: {
    run: 'Ishga tushirish',
    pause: 'To‘xtatib turish',
    resume: 'Davom ettirish',
    again: 'Qayta ishga tushirish',
    restart: 'Boshidan boshlash',
    cancel: 'Bekor qilish',
    speed: 'Tezlik',
    clock: 'Simulyatsiya vaqti',
  },
  run: {
    ready: 'Tayyor',
    'not-triggered': 'Ishga tushmadi',
    running: 'Bajarilmoqda',
    waiting: 'Tasdiq kutilmoqda',
    success: 'Muvaffaqiyatli',
    failure: 'Xato bilan tugadi',
    cancelled: 'Bekor qilindi',
  },
  job: {
    ready: 'Tayyor',
    pending: 'Bog‘liqliklarini kutmoqda',
    waiting: 'Tasdiq kutilmoqda',
    queued: 'Runner kutilmoqda',
    running: 'Bajarilmoqda',
    success: 'Muvaffaqiyatli',
    failure: 'Xato bilan tugadi',
    cancelled: 'Bekor qilindi',
    skipped: 'O‘tkazib yuborildi',
  },
  events: {
    push: 'Push',
    pull_request: 'Pull request',
    pull_request_target: 'Pull request (target)',
    workflow_dispatch: 'Qo‘lda ishga tushirish',
    schedule: 'Jadval bo‘yicha',
    release: 'Reliz',
    workflow_call: 'Boshqa ish jarayoni chaqiradi',
    workflow_run: 'Boshqa ish jarayonidan keyin',
    merge_group: 'Birlashtirish navbati',
    issues: 'Issue',
    issue_comment: 'Issue izohi',
  },
  trigger: { title: 'Trigger', fire: 'Hodisani ishga tushirish', fired: 'Ishga tushdi', off: 'Ishga tushmadi', listens: 'Kuzatadi' },
  why: (r) => {
    switch (r.code) {
      case 'noSuchEvent':
        return `Ish jarayoni ${code(r.event)} hodisasini kuzatmaydi.`
      case 'branch':
        return r.ignore
          ? `${code(r.name)} branches-ignore ga mos keladi: ${r.patterns.join(', ')}.`
          : `${code(r.name)} branches ro‘yxatida yo‘q: ${r.patterns.join(', ')}.`
      case 'tag':
        return r.ignore
          ? `${code(r.name)} tags-ignore ga mos keladi: ${r.patterns.join(', ')}.`
          : `${code(r.name)} tags ro‘yxatida yo‘q: ${r.patterns.join(', ')}.`
      case 'onlyTags':
        return 'Bu push trigger tarmoqlarni emas, faqat teglarni kuzatadi.'
      case 'onlyBranches':
        return 'Bu push trigger teglarni emas, faqat tarmoqlarni kuzatadi.'
      case 'types':
        return `U faqat quyidagi faoliyat turlarini kuzatadi: ${r.types.join(', ')}.`
    }
  },
  card: {
    copies: (n) => `${n} ta nusxa`,
    waitingFor: (env) => `Kimdir ${code(env)} ni tasdiqlashi kutilmoqda`,
    approve: 'Tasdiqlash',
    reject: 'Rad etish',
    skippedIf: 'O‘tkazib yuborildi: if: sharti noto‘g‘ri chiqdi',
    skippedNeeds: 'O‘tkazib yuborildi: u bog‘liq bo‘lgan job muvaffaqiyatsiz tugadi',
    cancelled: 'Ishga tushishidan oldin bekor qilindi',
    rejected: 'Joylash rad etildi',
    failFast: 'Bekor qilindi: boshqa nusxa xato berdi (fail-fast)',
    breakStep: 'Bu qadamni xato bilan tugat',
    fixStep: 'Bu qadam yana o‘tsin',
    protected: 'tasdiq kerak',
    added: 'GitHub bu qadamni har bir jobga qo‘shadi',
    waitsFor: (jobs) => `${jobs} ni kutadi`,
  },
  result: { title: 'Natija', hint: 'Faqat hech qaysi job xato bermaganda yashil yonadi' },
  tabs: { scenario: 'Sozlash', logs: 'Loglar', yaml: 'YAML', guide: 'Qanday ishlaydi' },
  scenario: {
    event: 'Hodisa',
    pushTo: 'Push qayerga',
    branchPush: 'tarmoqqa',
    tagPush: 'tegga',
    branch: 'Tarmoq',
    tag: 'Teg',
    from: 'Qaysi tarmoqdan',
    into: 'Qaysi tarmoqqa',
    inputs: 'Kirish qiymatlari',
    crons: 'Ishga tushish vaqti',
    starts: 'Bu hodisa ish jarayonini ishga tushiradi.',
    paths: 'paths: filtrlari “mos fayl o‘zgardi” deb hisoblanadi.',
    outputs: 'Qadam natijalari',
    outputsHelp: 'Skriptlar $GITHUB_OUTPUT ga nima yozishi. Keyingi shartlar shu qiymatlarni o‘qiydi.',
    reviews: 'Himoyalangan muhitlar',
    reviewsHelp: 'Himoyalangan muhitga joylaydigan job kimdir tasdiqlaguncha kutadi.',
    failures: 'Xato beradigan qadamlar',
    failuresHelp: 'Doskadagi istalgan qadamning xato belgisini bosib, uni xato bilan tugating.',
    clear: 'Hammasi o‘tsin',
    noEnvironments: 'Hech qaysi job muhitga joylamaydi.',
    noOutputs: 'Hech qaysi shart qadam natijasini o‘qimaydi.',
  },
  logs: {
    pick: 'Logini o‘qish uchun doskadagi jobni bosing.',
    history: 'Nima bo‘ldi',
    runner: 'Runner',
    needs: 'Bog‘liqliklar',
    condition: 'Shart (if)',
    yes: 'true',
    no: 'false',
    outputs: 'Natijalar',
    environment: 'Muhit',
    copy: 'Nusxalash',
    notYet: 'Hali boshlanmagan.',
    skippedIf: 'O‘tkazib yuborildi: if: sharti noto‘g‘ri chiqdi.',
    skippedAfter: 'O‘tkazib yuborildi: oldingi qadam xato berdi yoki ishga tushirish bekor qilindi.',
    forgiven: 'Xato berdi, lekin continue-on-error jobga davom etishga ruxsat beradi.',
    nothing: 'Hali qatorlar yo‘q.',
  },
  yaml: {
    edit: 'Tahrirlash',
    apply: 'Simulyatsiya qilish',
    cancel: 'Bekor qilish',
    paste: 'O‘zingiznikini qo‘ying',
    placeholder: '.github/workflows/ dagi ish jarayonini shu yerga qo‘ying…',
    local: 'Hech narsa hech qayerga yuborilmaydi: ish jarayoni brauzeringizda o‘qiladi va simulyatsiya qilinadi.',
    error: 'Bu ish jarayonini o‘qib bo‘lmadi',
  },
  problem: (p) => {
    switch (p.code) {
      case 'yaml':
        return p.line ? `${p.line}-qatorda YAML xatosi: ${p.message}` : `YAML xatosi: ${p.message}`
      case 'notMap':
        return 'Ish jarayoni on: va jobs: kabi kalitlardan iborat xarita bo‘lishi kerak.'
      case 'noOn':
        return 'GitHubga uni qachon ishga tushirishni aytadigan on: yo‘q.'
      case 'noJobs':
        return 'Bajariladigan jobs: yo‘q.'
      case 'unknownNeed':
        return `${code(p.job)} jobi ${code(p.need)} ga bog‘liq, lekin bunday job yo‘q.`
      case 'cycle':
        return `Bu joblar bir-biriga aylanma bog‘liq: ${p.jobs.join(', ')}.`
    }
  },
  narrate: {
    ready: (event) => `${event} hodisasini ishga tushirib, quvur bo‘ylab tok yuborish uchun “Ishga tushirish”ni bosing.`,
    off: 'Hodisa trigger filtrlariga mos kelmaydi, shuning uchun hech narsa ishlamaydi: batareya ulanmagan.',
    running: (job, step) => `${job} ${code(step)} ni bajarmoqda.`,
    together: (jobs) => `${jobs} bir vaqtda, har biri o‘z mashinasida bajarilmoqda.`,
    queued: (job) => `${job} bo‘sh runnerni kutmoqda.`,
    waiting: (job, env) => `${job} kimdir ${code(env)} ni tasdiqlashini kutmoqda.`,
    done: {
      success: (time) => `${time} da muvaffaqiyatli tugadi. Ishlagan barcha joblar o‘tdi.`,
      failure: (time) => `${time} dan keyin xato bilan tugadi. Xato bergan jobga bog‘liq joblar o‘tkazib yuborildi.`,
      cancelled: (time) => `${time} dan keyin bekor qilindi.`,
    },
  },
  history: (e, name) => {
    switch (e.kind) {
      case 'trigger':
        return 'Hodisa yuz berdi: ish jarayoni boshlanadi.'
      case 'cancel':
        return 'Kimdir ishga tushirishni bekor qildi.'
      case 'job-skip':
        return e.reason === 'if'
          ? `${name(e.job)} o‘tkazib yuborildi: if: sharti noto‘g‘ri chiqdi.`
          : e.reason === 'needs'
            ? `${name(e.job)} o‘tkazib yuborildi: u bog‘liq bo‘lgan job muvaffaqiyatsiz tugadi.`
            : `${name(e.job)} boshlanishidan oldin bekor qilindi.`
      case 'job-wait':
        return `${name(e.job)} ${code(e.env)} ga joylash uchun tasdiq kutmoqda.`
      case 'job-approve':
        return `${code(e.env)} tasdiqlandi: ${name(e.job)} davom etadi.`
      case 'job-reject':
        return `${code(e.env)} rad etildi: ${name(e.job)} xato bilan tugaydi.`
      case 'job-start':
        return e.copies > 1
          ? `${name(e.job)} bir vaqtda ${e.copies} ta mashinada boshlanadi.`
          : `${name(e.job)} ${e.runner} da boshlanadi.`
      case 'step-fail':
        return e.forgiven
          ? `${name(e.job)} da ${code(e.step)} xato berdi, lekin continue-on-error davom etishga ruxsat beradi.`
          : `${name(e.job)}${e.lane ? ` (${e.lane})` : ''} da ${code(e.step)} xato berdi.`
      case 'fail-fast':
        return `fail-fast: ${name(e.job)} ning boshqa nusxalari bekor qilindi.`
      case 'job-end':
        return `${name(e.job)}: ${{ success: 'o‘tdi', failure: 'xato berdi', cancelled: 'bekor qilindi', skipped: 'o‘tkazib yuborildi' }[e.conclusion]}.`
      case 'run-end':
        return { success: 'Muvaffaqiyatli tugadi.', failure: 'Xato bilan tugadi.', cancelled: 'Bekor qilindi.' }[
          e.conclusion
        ]
    }
  },
  timeline: {
    title: 'Vaqt chizig‘i',
    hint: 'Istalgan lahzani qayta ko‘rish uchun bo‘ylab suring. Yonma-yon chiziqlar bir vaqtda bajarilgan.',
  },
  guide: {
    intro:
      'Ish jarayoni — kodingiz uchun elektr zanjiri. Hodisa kalitni ulaydi, tok joblarga oqadi va har bir job qadamlari bajarilgan sari yonadi. Nima nimani kutayotganini bilish uchun simlarni kuzating.',
    pairs: [
      {
        circuit: 'Batareya va kalit',
        workflow: 'on: (trigger)',
        text: 'Hodisa yuz bermaguncha hech narsa ishlamaydi: push, pull request, “Run workflow” yoki jadval. branches: [main] kabi filtrlar qaysi hodisalar hisobga olinishini belgilaydi.',
      },
      {
        circuit: 'Doskadagi qism',
        workflow: 'Job',
        text: 'Har bir job o‘zining yangi mashinasini — runnerni oladi, u ishdan keyin tashlab yuboriladi. Joblar bir-biriga uzatmasa, hech narsani bo‘lishmaydi.',
      },
      {
        circuit: 'Sim',
        workflow: 'needs:',
        text: 'Job faqat o‘zi bog‘liq bo‘lgan barcha joblar tugagandan keyin boshlanadi. Bog‘liqligi yo‘q joblar parallel tarmoqlardek birga boshlanadi.',
      },
      {
        circuit: 'Ketma-ket qismlar',
        workflow: 'steps:',
        text: 'Qadamlar bitta mashinada birin-ketin bajariladi. Bittasi xato bersa, qolganlari o‘tkazib yuboriladi — xuddi ketma-ket zanjirdagi uzilishdek.',
      },
      {
        circuit: 'Kalit',
        workflow: 'if:',
        text: 'Shart job yoki qadam bajarilishini hal qiladi. Unda always() yoki failure() bo‘lmasa, faqat oldingi hammasi muvaffaqiyatli bo‘lganda bajariladi.',
      },
      {
        circuit: 'Parallel ulangan bir xil qism',
        workflow: 'strategy.matrix',
        text: 'Job har bir kombinatsiya uchun nusxalanadi, masalan Node 20, 22 va 24. fail-fast bilan bitta nusxaning xatosi boshqalarini bekor qiladi.',
      },
      {
        circuit: 'Kimdir bosadigan kalit',
        workflow: 'environment:',
        text: 'Himoyalangan muhit odam joylashni tasdiqlaguncha kutadi.',
      },
      {
        circuit: 'Simdagi signal',
        workflow: 'outputs va artifacts',
        text: 'Har bir mashina bo‘sh boshlangani uchun joblar keyingi joblarga qiymatlarni outputs orqali, fayllarni esa artifacts orqali uzatadi.',
      },
      {
        circuit: 'Lampochka',
        workflow: 'Natija',
        text: 'Hech qaysi job xato bermasagina natija yashil bo‘ladi. O‘tkazib yuborilgan joblar xato hisoblanmaydi.',
      },
    ],
    tryTitle: 'Sinab ko‘ring',
    tries: [
      '“Ishga tushirish”ni bosing va tok triggerdan har bir job orqali oqishini kuzating.',
      'Test qadamidagi xato belgisini bosing va qayta ishga tushiring: sim uziladi va undan keyingi joblar o‘tkazib yuboriladi.',
      'Tarmoqni feature/login ga o‘zgartiring: trigger filtri ish jarayonini boshlatmaydi.',
      'Node.js CI da bitta Node versiyasidagi testlarni buzing: fail-fast boshqa nusxalarni bekor qiladi.',
      '“Yig‘ish va joylash”da v1.4.0 tegini push qiling: production sizning tasdig‘ingizni kutadi.',
      'Ishning istalgan lahzasini qayta ko‘rish uchun vaqt chizig‘i bo‘ylab suring.',
    ],
  },
}
