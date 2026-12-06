import type { TelecomBook } from './types'

const round = (n: number) => Math.round(n)
const forms = { analog: 'analog kuchlanish', digital: 'bitlar', rf: 'RF signal', radio: 'radioto‘lqin', light: 'yorug‘lik' } as const

/** Uzbek (O‘zbekcha) */
export const uzTelecom: TelecomBook = {
  title: 'Telekom laboratoriyasi',
  modes: { call: 'Qo‘ng‘iroq yo‘li', waves: 'To‘lqinlar va fizika', scope: 'Modulyatsiya', map: 'Minoralar va qamrov', guide: 'Avlodlar va qo‘llanma' },
  techs: {
    landline: 'Statsionar telefon',
    '2g': '2G · GSM',
    '3g': '3G · UMTS',
    '4g': '4G · LTE',
    '5g': '5G · NR',
    walkie: 'To‘g‘ridan-to‘g‘ri radio (ratsiya)',
  },
  forms: {
    analog: { name: 'Analog', hint: 'tovush to‘lqiniga o‘xshash kuchlanish' },
    digital: { name: 'Bitlar', hint: 'raqamlar: nollar va birlar' },
    rf: { name: 'RF', hint: 'kabeldagi radiochastotali signal' },
    radio: { name: 'Radioto‘lqin', hint: 'havodagi elektromagnit to‘lqin' },
    light: { name: 'Yorug‘lik', hint: 'shisha tolada yorug‘lik chaqnashlari' },
  },
  parts: {
    mic: {
      name: 'Mikrofon',
      does: 'Tovush → kuchlanish',
      inside: 'Yupqa membrana havo bilan birga tebranadi; g‘altak, kondensator yoki eski telefonlarda ko‘mir donachalari bu harakatni o‘zgaruvchan kuchlanishga aylantiradi.',
    },
    adc: {
      name: 'ARO‘',
      does: 'Kuchlanish → bitlar',
      inside: 'Analog-raqamli o‘zgartkich kuchlanishni soniyasiga 8 000 marta o‘lchaydi (ovoz uchun yetarli) va har bir o‘lchovni son sifatida yozadi.',
    },
    codec: {
      name: 'Ovoz kodeki',
      does: 'Ovozni siqadi',
      inside: 'U ovoz qanday hosil bo‘lishini modellashtiradi va faqat model sozlamalarini yuboradi: 64 o‘rniga taxminan 12 kbit/s, shuning uchun havoga ancha ko‘p qo‘ng‘iroq sig‘adi. Narigi tomon ovozni qayta tiklaydi.',
    },
    modulator: {
      name: 'Modulyator',
      does: 'Bitlar → radiosignal',
      inside: 'Har bir bitlar guruhini tashuvchi to‘lqinga uning amplitudasi va fazasini sozlab yozadi (GMSK, QPSK, QAM …). Modulyatsiya bo‘limiga qarang.',
    },
    amplifier: {
      name: 'Kuchaytirgich',
      does: 'Kuchliroq qiladi',
      inside: 'Uzatishda quvvat kuchaytirgichi (PA) signalga minoragacha yetadigan kuch beradi. Qabul qilishda past shovqinli kuchaytirgich (LNA) antennadagi zaif signalni ortiqcha shovqin qo‘shmasdan ko‘taradi.',
    },
    antenna: {
      name: 'Antenna',
      does: 'Signal ↔ radioto‘lqin',
      inside: 'Chastotaga mos o‘lchamdagi metall bo‘lagi. Undagi harakatlanuvchi tok to‘lqin taratadi; o‘tib ketayotgan to‘lqin esa unda kichik tok hosil qiladi.',
    },
    air: {
      name: 'Havo',
      does: 'Radioto‘lqin tarqaladi',
      inside: 'To‘lqin masofa, devorlar, daraxtlar va yomg‘ir tufayli tarqalib, zaiflashadi. Yuqoriroq chastotalar tezroq zaiflashadi va devorlardan yomonroq o‘tadi.',
    },
    tower: {
      name: 'Uyali aloqa minorasi',
      does: 'Radio ↔ tarmoq',
      inside: 'Ustundagi antennalar va tayanch stansiya (BTS, NodeB, eNodeB yoki gNodeB): u o‘z sotasidagi har bir telefon bilan va backhaul orqali tarmoq bilan aloqa qiladi.',
    },
    fiber: {
      name: 'Optik tola',
      does: 'Uzoq masofaga yorug‘lik',
      inside: 'Sochdek ingichka shisha ip. Yorug‘lik chaqnashlari uning ichida qaytib-qaytib (to‘liq ichki qaytish) o‘nlab kilometrga kam yo‘qotish bilan boradi.',
    },
    core: {
      name: 'Yadro tarmog‘i',
      does: 'Topadi va ulaydi',
      inside: 'Operatorning kompyuterlari: ular SIM kartani tekshiradi, har bir telefon qaysi sotada ekanini kuzatadi, qo‘ng‘iroqlarni ulaydi, hisob uchun sanaydi va internetga bog‘laydi.',
    },
    demodulator: {
      name: 'Demodulyator',
      does: 'Radiosignal → bitlar',
      inside: 'Har bir simvolning amplitudasi va fazasini o‘lchaydi va yulduz turkumidagi eng yaqin nuqtani tanlaydi: o‘sha bitlar bo‘ladi.',
    },
    dac: {
      name: 'RAO‘',
      does: 'Bitlar → kuchlanish',
      inside: 'Raqamli-analog o‘zgartkich sonlar oqimini yana silliq o‘zgaruvchan kuchlanishga aylantiradi.',
    },
    speaker: {
      name: 'Karnay',
      does: 'Kuchlanish → tovush',
      inside: 'Magnit yonidagi g‘altakdagi tok diffuzorni u yoqdan bu yoqqa itaradi; diffuzor havoni harakatlantiradi — bu tovush.',
    },
    copper: {
      name: 'Mis juftlik',
      does: 'Telefon liniyasi',
      inside: 'Uyingizdan stansiyagacha boradigan ikkita o‘ralgan mis sim; o‘ralganlik halaqitlarni yo‘qotadi. Liniya quvvati va ovozingiz shu ikki simdan birga o‘tadi.',
    },
    exchange: {
      name: 'ATS',
      does: 'Qo‘ng‘iroqni ulaydi',
      inside: 'Telefon stansiyasi liniyangizni 48 V bilan quvvatlaydi, terilgan raqamni eshitadi, ovozni 64 kbit/s bitlarga aylantiradi va kerakli liniyaga ulaydi.',
    },
  },
  zones: { phoneA: 'Sizning telefoningiz', phoneB: 'Suhbatdosh telefoni', network: 'Operator tarmog‘i', line: 'Telefon liniyasi', air: 'Havo' },
  walls: (n) => `${n} ta devor`,

  call: {
    tech: 'Tarmoq',
    call: 'Qo‘ng‘iroq qilish',
    pause: 'To‘xtatish',
    again: 'Qayta qo‘ng‘iroq',
    prev: 'Orqaga',
    next: 'Keyingi',
    reset: 'Qayta yig‘ish',
    panels: { call: 'Qo‘ng‘iroq', part: 'Qism', tray: 'Qism qo‘shish' },
    ok: 'Zanjir ishlayapti: ovozingiz karnayga yetib bormoqda.',
    failed: 'Qo‘ng‘iroq o‘tmayapti',
    pick: 'Nima qilishini ko‘rish va o‘zgartirish uchun qismni bosing.',
    phases: {
      offhook: 'Go‘shak ko‘tarildi',
      dial: 'Raqam terilmoqda',
      ring: 'Jiringlamoqda',
      setup: 'Ulanish o‘rnatilmoqda',
      page: 'Chaqiruv',
      push: 'Bosib gapiring',
      talk: 'Ovozingiz yo‘lda',
      fail: 'Qo‘ng‘iroq amalga oshmadi',
    },
    say: {
      offhook: () =>
        'Go‘shakni ko‘tarish halqani yopadi: stansiyaning 48 V kuchlanishi telefon orqali tok o‘tkazadi, stansiya buni sezib, uzun gudok beradi.',
      dial: () =>
        'Har bir tugma bir vaqtda ikki ohang yuboradi (DTMF), masalan 5 = 770 Hz + 1336 Hz. Stansiya raqamni eshitadi va boshqa stansiyaga yo‘l tanlaydi.',
      ring: () =>
        'Uzoqdagi stansiya boshqa liniyaga taxminan 75–90 V, 20–25 Hz o‘zgaruvchan tok yuboradi: qo‘ng‘iroqni aynan shu chaladi. Go‘shakni ko‘tarish qo‘ng‘iroqqa javob beradi.',
      setup: (_tech, radio) =>
        `Telefoningiz minoradan (${radio.tower}) kanal so‘raydi. Yadro tarmog‘i (${radio.core}) SIM kartangizni tekshiradi va boshqa telefon qaysi sotada ekanini aniqlaydi.`,
      page: () =>
        'Tarmoq boshqa telefonni uning hududidagi minoralar orqali chaqiradi. Telefon javob beradi, o‘z kanalini oladi va jiringlay boshlaydi.',
      push: () =>
        'Gapirish tugmasini bosish: bitta ratsiya uzatadi, shu kanaldagi barcha ratsiyalar eshitadi. Minora ham, tarmoq ham yo‘q, shuning uchun faqat qamrov ichida.',
    },
    hop: ({ hop, radio, km, walls }) => {
      switch (hop.kind) {
        case 'mic':
          return 'Mikrofon ovozingizni — havo bosimi to‘lqinlarini — kichik o‘zgaruvchan kuchlanishga aylantiradi: tovushning analog nusxasi.'
        case 'copper':
          return `Mis juftlik bu kuchlanishni ${km} km uzoqlikdagi stansiyaga olib boradi. Stansiya telefonni shu simlar orqali quvvatlaydi.`
        case 'exchange':
          return hop.from === 'analog'
            ? 'Stansiya ovozni soniyasiga 8 000 marta 8 bitdan o‘lchaydi (64 kbit/s) va bu bitlarni optik tola orqali boshqa stansiyaga yo‘naltiradi.'
            : 'Boshqa stansiya bitlarni yana kuchlanishga aylantirib, suhbatdoshning mis juftligiga yuboradi.'
        case 'adc':
          return 'ARO‘ kuchlanishni soniyasiga 8 000 marta o‘lchaydi va har bir o‘lchovni son sifatida yozadi: endi ovozingiz bitlar.'
        case 'codec':
          return `Ovoz kodeki (${radio.codec}) quloqqa keraklisini saqlab, ovozni taxminan ${radio.kbps} kbit/s ga joylaydi; narigi tomonda xuddi shu kodek uni qayta tiklaydi.`
        case 'modulator':
          return `Modulyator bitlarni ${radio.mhz} MHz tashuvchiga ${radio.modulation} bilan yozadi: har bir bitlar guruhi to‘lqinning bitta amplituda va fazasiga aylanadi.`
        case 'amplifier':
          return hop.from === 'rf'
            ? 'Kuchaytirgich radiosignalni uzoqqa borishi uchun yetarlicha kuchli qiladi yoki qabul qiluvchi antennadan keyin zaif signalni shovqindan yuqori ko‘taradi.'
            : 'Kuchaytirgich signalni kuchaytiradi.'
        case 'antenna':
          return hop.from === 'rf'
            ? 'Antenna elektr signalini havoda tarqaladigan radioto‘lqinga aylantiradi.'
            : 'Antenna radioto‘lqinning kichik qismini ushlab, yana elektr signaliga aylantiradi.'
        case 'air':
          return `Radioto‘lqin ${km} km${walls ? `, ${walls} ta devor orqali` : ''} yo‘l bosib, ${round(hop.dbm ?? 0)} dBm (4 tadan ${hop.bars ?? 0} ta chiziq) bilan yetib keladi. Masofa va devorlar uni zaiflashtiradi.`
        case 'tower':
          return hop.from === 'radio'
            ? `Minoraning tayanch stansiyasi (${radio.tower}) signalingizni qabul qiladi, yana bitlarga aylantiradi va optik tola orqali operator tarmog‘iga yuboradi.`
            : `Suhbatdosh yonidagi minora (${radio.tower}) qo‘ng‘iroqni uning telefoniga radioto‘lqin sifatida yuboradi.`
        case 'fiber':
          return `Optik tola qo‘ng‘iroqni yorug‘lik chaqnashlari sifatida ${km} km ga, soniyasiga taxminan 200 000 km tezlikda olib boradi.`
        case 'core':
          return `Yadro tarmog‘i (${radio.core}) boshqa telefon qaysi minora ostida ekanini biladi va ikkalasini ulaydi. 4G va 5G da ovoz internet paketlari sifatida boradi (VoLTE, VoNR).`
        case 'demodulator':
          return `Demodulyator har bir simvolning amplitudasi va fazasini o‘lchab, ularni yana bitlarga aylantiradi (${radio.modulation}).`
        case 'dac':
          return 'RAO‘ sonlarni yana silliq o‘zgaruvchan kuchlanishga aylantiradi.'
        case 'speaker':
          return 'Karnay kuchlanishni harakatlanuvchi havoga aylantiradi: suhbatdosh ovozingizni eshitadi. Uning javobi xuddi shu yo‘l bilan teskari yo‘nalishda qaytadi.'
      }
    },
    problem: (p, name) => {
      switch (p.code) {
        case 'noMic':
          return 'Mikrofon yo‘q: har bir qo‘ng‘iroq undan boshlanadi.'
        case 'wrongInput':
          return p.wants.length
            ? `“${name(p.kind)}” ${p.wants.map((f) => forms[f]).join(' yoki ')} kutadi, lekin ${forms[p.got]} olyapti. Undan oldin birini ikkinchisiga aylantiradigan qism yetishmayapti.`
            : `“${name(p.kind)}” ga hech narsa kira olmaydi: qo‘ng‘iroq shu yerdan boshlanadi.`
        case 'off':
          return `“${name(p.kind)}” o‘chirilgan yoki uzilgan: signal shu yerda to‘xtaydi.`
        case 'deadEnd':
          return `Signal “${name(p.kind)}” dan ${forms[p.form]} sifatida chiqadi, lekin hech qayerga bormaydi. Uni keyingi qismga ulang.`
        case 'loop':
          return 'Simlar aylana bo‘ylab yuradi va hech qachon karnayga yetmaydi.'
        case 'noSignal':
          return `Juda zaif: ${p.km} km dan keyin ${round(p.dbm)} dBm yetib keladi, lekin kamida ${round(p.need)} dBm kerak. Yaqinroq keling, devorlarni olib tashlang, kuchaytirgich qo‘shing yoki pastroq chastota tanlang (2G 5G dan uzoqroqqa yetadi).`
        case 'noCore':
          return 'Ikki minora qo‘ng‘iroqni o‘zi ulay olmaydi: yadro tarmog‘i boshqa telefonni topib, ikkalasini birlashtirishi kerak. Yadro tarmog‘ini ular orasiga qo‘ying.'
        case 'longLine':
          return `${p.km} km mis sim juda uzun: ovoz so‘nib qoladi. Haqiqiy liniyalar taxminan 8 km dan qisqa bo‘ladi; uzoqroq masofalar uchun optik tola ishlatiladi.`
      }
    },
    note: (n) => {
      switch (n.code) {
        case 'noCodec':
          return 'Ovoz kodeki yo‘q: ovoz taxminan 12 o‘rniga 64 kbit/s egallaydi, shuning uchun minora taxminan besh barobar kam qo‘ng‘iroq o‘tkaza oladi.'
        case 'weak':
          return `Zaif signal (${round(n.dbm)} dBm): ovoz uzilib qolishi mumkin.`
        case 'noAmp':
          return 'Uzatuvchi antennadan oldin quvvat kuchaytirgichi yo‘q: uni faqat juda yaqindan eshitish mumkin.'
        case 'noLna':
          return 'Qabul qiluvchi antennadan keyin kuchaytirgich yo‘q: zaif signallar shovqinda yo‘qolib ketadi.'
      }
    },
    signal: (dbm, bars) => `${round(dbm)} dBm · ${bars}/4`,
    length: 'Uzunlik',
    working: 'Ishlayapti',
    remove: 'Qismni olib tashlash',
    takesGives: 'Oladi → beradi',
    trayHint: 'Qism qo‘shing, so‘ng ularni ulash uchun uning o‘ngdagi nuqtasidan keyingi qismning chapdagi nuqtasiga torting.',
    connectHint: 'O‘chirish uchun sim yoki qismni tanlab, Delete tugmasini bosing.',
  },

  scope: {
    scheme: 'Modulyatsiya',
    schemes: {
      am: { name: 'AM', used: 'AM radio (o‘rta to‘lqin)' },
      fm: { name: 'FM', used: 'FM radio, 1G telefonlar, ratsiyalar' },
      ask: { name: 'ASK (yoq–o‘chir)', used: 'masofadan boshqarish pultlari, oddiy datchiklar' },
      fsk: { name: 'FSK · GMSK', used: '2G GSM GMSK dan — FSK ning silliq turidan foydalanadi' },
      bpsk: { name: 'BPSK', used: 'GPS, kosmik zondlar bilan aloqa' },
      qpsk: { name: 'QPSK', used: '3G, signal zaif bo‘lganda 4G/5G' },
      '8psk': { name: '8PSK', used: 'EDGE: 2G telefonlardagi “E”' },
      '16qam': { name: '16-QAM', used: 'HSPA (H), 4G' },
      '64qam': { name: '64-QAM', used: 'HSPA+ (H+), 4G, Wi-Fi' },
      '256qam': { name: '256-QAM', used: 'LTE-Advanced (4G+), 5G, Wi-Fi' },
    },
    text: 'Xabar',
    snr: 'Signal va shovqin',
    snrHint: 'Pastroq — zaifroq signal: minoradan uzoqroq yoki devorlar ko‘proq.',
    noise: 'Yangi shovqin',
    message: 'Nima yuboriladi',
    carrier: 'Tashuvchi to‘lqin',
    signal: 'Modulyatsiyalangan signal (shovqin bilan)',
    constellation: 'Yulduz turkumi',
    sent: 'Yuborilgan',
    received: 'Qabul qilingan',
    errors: (wrong, total) => `${total} bitdan ${wrong} tasi xato`,
    bitsPerSymbol: (n) => `simvolga ${n} bit`,
    speed: (mbps) => `20 MHz kanalda: taxminan ${round(mbps)} Mbit/s`,
    analog:
      'AM va FM bitlarni emas, tovush to‘lqinining o‘zini tashiydi: AM to‘lqin kuchini, FM esa chastotasini o‘zgartiradi. Shovqin shunchaki shitirlash bo‘lib eshitiladi.',
    tip: 'Har bir nuqta qabul qilgich farqlay oladigan bitta holat. Nuqtalar ko‘p bo‘lsa, simvolga ko‘proq bit va yuqoriroq tezlik to‘g‘ri keladi, lekin ular bir-biriga yaqinroq turadi, shuning uchun ularni chalkashtirishga kamroq shovqin yetadi. Telefonlar signal o‘zgarishiga qarab ular orasida doim almashib turadi.',
  },

  map: {
    hint: 'Telefonni yoki minorani suring; minorani o‘zgartirish uchun uni bosing. Ranglar u yerda olinadigan eng yangi tarmoqni ko‘rsatadi.',
    phone: 'Sizning telefoningiz',
    noService: 'Aloqa yo‘q',
    serving: 'Minora',
    distance: 'Masofa',
    walls: 'Devorlar',
    signal: 'Signal',
    speed: 'Tezlik',
    modulation: 'Modulyatsiya',
    song: (time) => `5 MB qo‘shiq: ${time}`,
    tower: 'Minora',
    gens: 'Avlodlar',
    band: '5G diapazoni',
    bands: { low: 'Past · 700 MHz', mid: 'O‘rta · 3,5 GHz', high: 'mmWave · 28 GHz' },
    aggregation: 'Bir vaqtda ikki 4G diapazoni (LTE+)',
    on: 'Efirda',
    add: 'Minora qo‘shish',
    remove: 'Olib tashlash',
    reset: 'Minoralarni tiklash',
    walk: 'Shahar bo‘ylab yurish',
    stopWalk: 'To‘xtash',
    lteLabel: 'Telefon 4G ni ko‘rsatishi',
    legend: 'Eng yaxshi tarmoq',
    handovers: 'Uzatishlar (handover)',
    handover: (from, to) => `${from} → ${to}`,
    none: 'Hali yo‘q',
    icons: {
      none: 'Yaqin atrofda minora yo‘q',
      G: 'GPRS: 2G ma’lumot, taxminan 40 kbit/s',
      E: 'EDGE: tezroq 2G (8PSK), taxminan 200 kbit/s',
      '3G': 'UMTS: oddiy 3G, taxminan 384 kbit/s',
      H: 'HSPA: tezroq 3G, 14 Mbit/s gacha',
      'H+': 'HSPA+: eng tez 3G, 42 Mbit/s gacha',
      '4G': '4G (LTE): o‘nlab Mbit/s',
      LTE: 'LTE: 4G bilan bir xil',
      '4G+': 'LTE-Advanced: bir vaqtda bir nechta 4G diapazoni',
      'LTE+': 'LTE-Advanced: bir vaqtda bir nechta 4G diapazoni',
      '5G': 'Past yoki o‘rta diapazondagi 5G: yuzlab Mbit/s',
      '5G+': 'mmWave dagi 5G: 1 Gbit/s dan ortiq, lekin faqat yaqinda',
    },
  },

  waves: {
    intro:
      'Har bir qo‘ng‘iroq — fizika: yorug‘lik tezligida tarqaladigan, yoyiladigan, qaytadigan, egiladigan va axborot tashiydigan elektr va magnit maydonlar to‘lqini. Mana uning ortidagi qonunlar, har biri o‘ynash mumkin bo‘lgan chizma bilan.',
    why: 'Telefonlar uchun nega muhim',
    cards: {
      anatomy: {
        title: 'To‘lqin nima?',
        law: 'To‘lqin uzunligi, chastota, davr, amplituda',
        text: 'To‘lqin — tarqalayotganda takrorlanadigan shakl. Chastota f — u soniyada necha marta takrorlanishi (gers), davr T = 1/f — bitta takrorlanish qancha vaqt olishi, to‘lqin uzunligi λ — bitta takrorlanish uzunligi, amplituda A esa uning kuchi. Tezlik ularni bog‘laydi: v = f·λ. Chastotani oshirsangiz, to‘lqin uzunligi qisqaradi.',
        why: 'Telefon radiosiga chastota beriladi, masalan 1800 MHz, qolgan hammasi undan kelib chiqadi: to‘lqin uzunligi, antenna o‘lchami, signal qanchalik uzoqqa yetishi.',
      },
      light: {
        title: 'Chastota va to‘lqin uzunligi',
        law: 'c = f · λ',
        text: 'Radioto‘lqinlar yorug‘lik tezligida tarqaladi, c ≈ soniyasiga 300 000 km, shuning uchun chastota to‘lqin uzunligini belgilaydi: λ = c / f. 1 MHz li to‘lqin 300 m, 3,5 GHz dagi 5G taxminan 8,6 sm, 28 GHz dagi mmWave esa taxminan 1 sm uzunlikda.',
        why: 'Antenna to‘lqin uzunligining taxminan yarmi (yoki choragi) bo‘lganda eng yaxshi ishlaydi. Shuning uchun AM ustunlari ulkan, telefon esa korpusida bir nechta kichik antennani yashiradi.',
      },
      spectrum: {
        title: 'Elektromagnit spektr',
        law: 'Foton energiyasi E = h · f',
        text: 'Radio, mikroto‘lqinlar, infraqizil, ko‘rinadigan yorug‘lik, ultrabinafsha, rentgen va gamma nurlari — hammasi turli chastotali bir xil to‘lqin. Barcha telekom diapazonlari radio va mikroto‘lqin qismida joylashgan, optik tola esa infraqizil yorug‘likdan foydalanadi. Har bir foton E = h·f energiya tashiydi.',
        why: '5G fotonining energiyasi kimyoviy bog‘ni uzish uchun taxminan million marta kam; ionlovchi nurlanish faqat ultrabinafshadan boshlanadi. Telefon signallarining tanaga ma’lum ta’siri — biroz isitish.',
      },
      em: {
        title: 'Elektromagnit to‘lqin',
        law: 'Maksvell tenglamalari',
        text: 'O‘zgaruvchan elektr maydon magnit maydon hosil qiladi, o‘zgaruvchan magnit maydon esa elektr maydon hosil qiladi (Faradey, Amper–Maksvell). Shunday qilib ikkalasi bir-birini qo‘llab-quvvatlaydi, bir-biriga va tarqalish yo‘nalishiga perpendikulyar holda, c = 1/√(μ₀ε₀) tezlikda. Elektr maydon yo‘nalishi — qutblanish.',
        why: 'Antenna bo‘ylab yuqoriga-pastga yuradigan tok bu to‘lqinni boshlaydi, elektr maydon bo‘ylab joylashgan qabul qiluvchi antenna esa eng ko‘p qabul qiladi. Minoralar ikki oqimni tashish uchun bir vaqtda ikki qutblanishda (±45°) uzatadi (MIMO).',
      },
      inverse: {
        title: 'Tarqalib ketish',
        law: 'Teskari kvadrat qonuni · yo‘l yo‘qotishi · detsibellar',
        text: 'Kichik manbadan quvvat yuzasi masofa kvadratiga qarab o‘sadigan sfera bo‘ylab tarqaladi: ikki barobar uzoqda — quvvatning to‘rtdan biri, ya’ni har ikki barobarda 6 dB kam. Shaharda devorlar, daraxtlar va yer uni yanada tezroq kamaytiradi.',
        why: 'Minora o‘nlab vatt yuboradi, telefon esa vattning o‘n trillionidan birini (−100 dBm) olib ham ishlay oladi. Sota o‘lchami chastotaga bog‘liqligi va bino ichida qiyinroq bo‘lishi shundan.',
      },
      snell: {
        title: 'Qaytish va sinish',
        law: 'Snellius qonuni va to‘liq ichki qaytish',
        text: 'To‘lqin yangi moddaga duch kelganda bir qismi xuddi shu burchakda qaytadi (qaytish), bir qismi esa tezligi o‘zgargani uchun yangi yo‘nalishda ichkariga kiradi (sinish): n₁·sin θ₁ = n₂·sin θ₂. Zichroq moddadan yengilroqqa o‘tishda kritik burchakdan keyin hammasi qaytadi: to‘liq ichki qaytish.',
        why: 'Optik tola shunga asoslangan: shisha o‘zakdagi yorug‘lik o‘nlab kilometr davomida qobiqdan qaytib boradi. Binolardan qaytgan radioto‘lqinlar minora ko‘rinmaydigan ko‘chalarga ham signal olib keladi.',
      },
      diffraction: {
        title: 'Difraksiya: burchakdan aylanib o‘tish',
        law: 'θ ≈ λ / a',
        text: 'Teshik yoki chetdan o‘tgan to‘lqin uning ortida yoyiladi. To‘lqin uzunligi teshikka nisbatan qancha uzun bo‘lsa, shuncha ko‘p yoyiladi; teshikdan ancha qisqa to‘lqinlar esa nur kabi deyarli to‘g‘ri boradi.',
        why: '900 MHz to‘lqinlar (33 sm) binolar va tepaliklarni aylanib o‘tadi; mmWave (1 sm) deyarli o‘tmaydi, shuning uchun unga ochiq ko‘rinish va ko‘plab kichik sotalar kerak.',
      },
      interference: {
        title: 'Interferensiya va ko‘p yo‘llilik',
        law: 'Superpozitsiya',
        text: 'To‘lqinlar uchrashgan joyda qo‘shiladi. Bir maromda bo‘lsa, kattaroq to‘lqin hosil qiladi (kuchaytiruvchi); yarim to‘lqin uzunligiga siljigan bo‘lsa, bir-birini yo‘qotadi (so‘ndiruvchi). Ikki manba kuchli va o‘lik nuqtalar naqshini hosil qiladi.',
        why: 'Qaytgan to‘lqinlar telefonga bir vaqtda ko‘p yo‘llar bilan yetadi, shuning uchun uni bir necha santimetr surish signalni ancha o‘zgartirishi mumkin (so‘nish). 4G va 5G buni foydaga aylantiradi: MIMO turli yo‘llar bo‘ylab turli oqimlar yuboradi.',
      },
      doppler: {
        title: 'Dopler effekti',
        law: 'f′ = f · c / (c − v)',
        text: 'Harakatlanuvchi manba oldidagi to‘lqinlarni siqadi, ortidagilarini cho‘zadi: oldinda chastota yuqoriroq, ortda pastroq — o‘tib ketayotgan tez yordam sirenasidek. Manba to‘lqinga nisbatan qancha tez bo‘lsa, siljish shuncha katta.',
        why: 'Radio shunchalik tezki, mashina uni bor-yo‘g‘i bir necha yuz gersga siljitadi, lekin qabul qilgichlar baribir tuzatadi; tezyurar poyezdlar va past orbitali sun’iy yo‘ldoshlar uchun siljish katta va uni doim kuzatib borish kerak.',
      },
      fourier: {
        title: 'Har bir signal sinuslar yig‘indisi',
        law: 'Furye qatori',
        text: 'Har qanday takrorlanuvchi signalni uning chastotasining butun karralaridagi sinusoidalardan yig‘ish mumkin. O‘tkir to‘rtburchak to‘lqinga ko‘p garmonikalar kerak; ozgina bo‘lsa, chetlari yumaloq chiqadi.',
        why: 'Keskin, tez o‘zgarishlarga keng polosa kerak. Kanal polosasi simvollar qanchalik tez o‘zgarishini cheklaydi, shuning uchun kengroq kanallar (4G da 20 MHz, 5G da 100 MHz) ko‘proq ma’lumot tashiydi.',
      },
      sampling: {
        title: 'Diskretlash va aliasing',
        law: 'Naykvist–Shennon teoremasi',
        text: 'To‘lqinni sonlarga aylantirish uchun u muntazam lahzalarda o‘lchanadi. Eng yuqori chastotaning har davrida kamida ikki marta o‘lchash (f_s ≥ 2·f_max) uni aniq tiklash imkonini beradi. Sekinroq bo‘lsa, soxta pastroq chastota paydo bo‘ladi: aliasing, xuddi filmlarda g‘ildiraklar orqaga aylanayotgandek ko‘rinishi kabi.',
        why: 'Telefon ovozi 3,4 kHz bilan cheklanadi va soniyasiga 8 000 marta, ya’ni ikki barobardan biroz ko‘proq o‘lchanadi. Mashhur 64 kbit/s (8 000 × 8 bit) shundan kelib chiqadi.',
      },
      shannon: {
        title: 'Kanal sig‘imi',
        law: 'Shennon–Xartli teoremasi',
        text: 'Kanal soniyasiga tashiy oladigan eng ko‘p bitlar soni faqat uning polosasi B va signal/shovqin nisbatiga bog‘liq: C = B·log₂(1 + S/N). Polosani ikki barobar oshirish sig‘imni ham ikki barobar oshiradi; yaxshiroq signal esa gersga bitlarni juda sekin qo‘shadi.',
        why: 'Shuning uchun har bir avlod kengroq kanallar oldi (2G da 200 kHz, mmWave 5G da 400 MHz gacha), minoraga yaqin, toza signalli telefon esa 256-QAM dan foydalana oladi.',
      },
      beam: {
        title: 'Nurni shakllantirish (beamforming)',
        law: 'Antenna massivlari',
        text: 'Bir xil to‘lqinni har biri biroz kechiktirib (faza siljitib) yuboradigan bir nechta antenna bir yo‘nalishda kuchli qo‘shiladi, boshqalarida esa yo‘qoladi. Kechikishlarni o‘zgartirish hech narsani qimirlatmasdan nurni buradi; antennalar ko‘paysa, nur torroq va kuchliroq bo‘ladi.',
        why: '5G minoralarida har bir telefonga nur yo‘naltirish uchun 64 yoki undan ko‘p antenna bor (massiv MIMO): ular uzoqroqqa yetadi va bir chastotada bir vaqtda bir nechta foydalanuvchiga xizmat qiladi.',
      },
    },
    labels: {
      frequency: 'Chastota',
      amplitude: 'Amplituda',
      wavelength: 'To‘lqin uzunligi',
      period: 'Davr',
      speed: 'Tezlik',
      slow: 'Sekinlashtirilgan: ekranda to‘lqin soniyasiga 4 sm siljiydi',
      halfWave: 'Yarim to‘lqinli dipol (λ/2)',
      quarterWave: 'Chorak to‘lqinli antenna (λ/4)',
      photon: 'Foton energiyasi',
      ionising: 'Ionlovchi',
      nonIonising: 'Ionlamaydigan',
      electric: 'elektr maydon',
      magnetic: 'magnit maydon',
      vertical: 'Vertikal qutblanish',
      horizontal: 'Gorizontal qutblanish',
      distance: 'Minoradan masofa',
      received: 'Qabul qilingan',
      freeSpace: 'ochiq fazo',
      city: 'shahar',
      angle: 'Tushish burchagi',
      top: 'Yuqoridagi modda',
      bottom: 'Pastdagi modda',
      critical: 'Kritik burchak',
      tir: 'To‘liq ichki qaytish',
      reflected: 'Qaytgan',
      refracted: 'Singan',
      gap: 'Teshik (a)',
      phase: 'Fazalar farqi',
      waveA: 'A to‘lqin',
      waveB: 'B to‘lqin',
      sum: 'A + B',
      constructive: 'Kuchaytiruvchi',
      destructive: 'So‘ndiruvchi',
      spacing: 'Manbalar orasidagi masofa',
      ahead: 'Oldinda',
      behind: 'Ortda',
      harmonics: 'Garmonikalar',
      time: 'Vaqt',
      spectrum: 'Spektr',
      signal: 'Signal chastotasi',
      sampleRate: 'Diskretlash chastotasi',
      alias: 'Aliasing',
      faithful: 'Aniq',
      bandwidth: 'Polosa kengligi',
      snr: 'Signal/shovqin',
      capacity: 'Sig‘im',
      efficiency: 'Spektral samaradorlik',
      elements: 'Massivdagi antennalar',
      steer: 'Nur yo‘nalishi',
    },
    refs: { field: 'Futbol maydoni', bus: 'Avtobus', person: 'Odam', phone: 'Telefon', coin: 'Tanga', grain: 'Guruch doni' },
    regions: {
      radio: 'Radio',
      microwave: 'Mikroto‘lqin',
      infrared: 'Infraqizil',
      visible: 'Yorug‘lik',
      ultraviolet: 'UB',
      xray: 'Rentgen',
      gamma: 'Gamma',
    },
    markers: {
      am: 'AM radio',
      fm: 'FM radio',
      tv: 'TV',
      gsm: '2G GSM',
      gps: 'GPS',
      lte: '4G LTE',
      wifi: 'Wi-Fi',
      nr: '5G',
      mmwave: '5G mmWave',
      fiber: 'Optik tola (infraqizil)',
      light: 'Yashil yorug‘lik',
      xray: 'Rentgen',
    },
    media: { air: 'Havo', water: 'Suv', glass: 'Shisha', core: 'Tola o‘zagi', cladding: 'Qobiq' },
    dopplerCases: { car: 'Mashina · 120 km/soat · 3,5 GHz', train: 'Poyezd · 350 km/soat · 3,5 GHz', satellite: 'Past orbitali sun’iy yo‘ldosh · 2 GHz' },
    db: {
      title: 'Detsibellar: qo‘shish orqali ko‘paytirish',
      rows: [
        { db: '+3 dB', text: 'quvvat ikki barobar' },
        { db: '+10 dB', text: 'quvvat o‘n barobar' },
        { db: '−20 dB', text: 'yuzdan bir' },
        { db: '0 dBm', text: '1 millivatt' },
        { db: '30 dBm', text: '1 vatt' },
        { db: '43 dBm', text: '20 W: minoraning bitta sektori' },
        { db: '−100 dBm', text: '0,1 pikovatt: telefon uchun yaroqli signal' },
      ],
    },
  },

  guide: {
    sections: { phone: 'Telefon', gens: '1G dan 6G gacha', icons: 'Telefoningizdagi harflar', speeds: 'Tezliklar', terms: 'Bilish kerak bo‘lgan so‘zlar' },
    phone: {
      intro: 'Mobil telefonlardan ancha oldin telefon mikrofon, eshitgich, qo‘ng‘iroq va kalitdan iborat bo‘lib, stansiyaga ikkita mis sim bilan ulangan edi.',
      steps: [
        { title: 'Liniya', text: 'Uyingizdan stansiyagacha ikkita mis sim boradi. Stansiya ularda 48 V o‘zgarmas kuchlanish ushlab turadi, shuning uchun oddiy telefon elektr o‘chganda ham ishlaydi.' },
        { title: 'Go‘shak ko‘tarildi', text: 'Go‘shakni ko‘tarish kalitni ulaydi: taxminan 20–40 mA tok oqadi, stansiya buni sezib, uzun gudok beradi.' },
        { title: 'Raqam terish', text: 'Diskli telefonlar tokni impulslarga bo‘lardi (3 = uchta chiqillash). Tugmali telefonlar har bir tugma uchun ikki ohang yuboradi (DTMF): biri qatordan, biri ustundan.' },
        { title: 'Ulash', text: 'Bir vaqtlar operatorlar qo‘ng‘iroqlarni shtekerlar bilan qo‘lda ulashardi. Keyin mexanik kommutatorlar keldi, bugun esa raqamli stansiyalar har bir qo‘ng‘iroqni ko‘pincha optik tola orqali 64 kbit/s bitlar sifatida tashiydi.' },
        { title: 'Jiringlash', text: 'Jiringlatish uchun stansiya liniyaga 75–90 V, 20–25 Hz o‘zgaruvchan tok yuboradi — bu qo‘ng‘iroq bolg‘achasini tebratishga yetadi.' },
        { title: 'Gaplashish', text: 'Ovozingiz tokni o‘zgartiradi; narigi tomondagi eshitgich bu o‘zgarishlarni yana tovushga aylantiradi. Ikkala yo‘nalish ham shu ikki simdan foydalanadi.' },
      ],
      keypad: 'DTMF klaviaturasi',
      keypadHint: 'Ikki ohangini eshitish uchun tugmani bosing: qatori past ohangni, ustuni baland ohangni beradi.',
      tones: { dial: 'Uzun gudok', busy: 'Band', ringback: 'Chaqiruv' },
    },
    gens: {
      '1g': {
        name: '1G · analog',
        what: 'Ilk mobil telefonlar: faqat ovoz, FM radio sifatida uzatilgan.',
        how: 'Har bir qo‘ng‘iroq o‘z chastotasini olardi (FDMA). Hech narsa shifrlanmagan: skaneri bor har kim tinglay olardi.',
        news: 'Uyali g‘oyaning o‘zi: chastotalarni qayta ishlatadigan ko‘plab kichik sotalar va ular orasida uzatish.',
      },
      '2g': {
        name: '2G · GSM',
        what: 'Raqamli ovoz, SMS va SIM karta.',
        how: 'Har bir 200 kHz kanal 8 ta vaqt oralig‘iga bo‘linadi (TDMA): sakkizta qo‘ng‘iroq navbatma-navbat 0,577 ms dan oladi, shunchalik tezki, hech kim sezmaydi.',
        news: 'Shifrlash, rouming, SMS. Ma’lumot keyinroq keldi: GPRS (G) va 8PSK bilan simvolga 3 bit yuboradigan EDGE (E).',
      },
      '3g': {
        name: '3G · UMTS',
        what: 'Mobil internet va videoqo‘ng‘iroqlar.',
        how: 'Hamma bir vaqtda bir xil 5 MHz da, har biri o‘z kodi bilan uzatadi (CDMA); qabul qilgich olomon ichidan bitta kodni ajratib oladi.',
        news: 'HSPA (H) va HSPA+ (H+) 16- va 64-QAM ni qo‘shib, 3G ni ilovalar uchun yetarlicha tez qildi.',
      },
      '4g': {
        name: '4G · LTE',
        what: 'Hamma narsa internet ma’lumoti, hatto ovoz ham (VoLTE).',
        how: 'Kanal yuzlab tor quyi tashuvchilarga bo‘linadi (OFDMA); har bir foydalanuvchi bir lahzaga ularning bloklarini oladi. MIMO bir nechta antenna orqali bir nechta oqim yuboradi.',
        news: '256-QAM gacha, tashuvchilarni birlashtirish (LTE+ / 4G+), HD ovoz.',
      },
      '5g': {
        name: '5G · NR',
        what: 'Ancha tezroq, ancha kam kechikish, km² ga million qurilmagacha.',
        how: 'Moslashuvchan OFDMA, har bir telefonga nur yo‘naltiradigan massiv MIMO antennalari va yangi diapazonlar: past (uzoq), o‘rta (3,5 GHz) va mmWave (juda tez, juda qisqa).',
        news: 'Mashinalar va avtomobillar uchun juda past kechikish, tarmoqni bo‘laklash. Dastlabki 5G (NSA) hali 4G ga tayanadi; mustaqil 5G (SA) esa tayanmaydi.',
      },
      '6g': {
        name: '6G · kelmoqda',
        what: 'Hali tadqiqot bosqichida, taxminan 2030-yilda kutilmoqda.',
        how: 'Sinovdagi g‘oyalar: teragers chastotalari, sun’iy intellekt boshqaradigan tarmoqlar, atrofni ham sezadigan radio, tarmoq qismi sifatidagi sun’iy yo‘ldoshlar.',
        news: 'Maqsadlar: 1 Tbit/s gacha va 0,1 ms dan kam kechikish.',
      },
    },
    access: {
      FDMA: 'Har bir foydalanuvchi o‘z chastotasini oladi, xuddi yo‘ldagi polosalar kabi.',
      TDMA: 'Foydalanuvchilar bir chastotada, har biri o‘z vaqt oralig‘ida navbatma-navbat ishlaydi.',
      CDMA: 'Hamma bir vaqtda gapiradi, har biri boshqa kodda.',
      OFDMA: 'Ko‘plab tor quyi tashuvchilar; har bir foydalanuvchi chastota × vaqt bloklarini oladi.',
    },
    accessTitle: 'Foydalanuvchilar efirni qanday bo‘lishadi',
    labels: {
      year: 'Yil',
      standards: 'Standartlar',
      access: 'Bo‘lishish',
      modulation: 'Modulyatsiya',
      typical: 'Odatiy tezlik',
      peak: 'Eng yuqori tezlik',
      latency: 'Kechikish',
      icons: 'Telefonda ko‘rinishi',
      future: 'Hali yo‘q',
    },
    icons: [
      { icon: 'G', text: 'GPRS: 2G ma’lumot, juda sekin (taxminan 40 kbit/s).' },
      { icon: 'E', text: 'EDGE: 8PSK tufayli tezroq 2G ma’lumot (taxminan 200 kbit/s).' },
      { icon: '3G', text: 'UMTS: oddiy 3G (taxminan 384 kbit/s).' },
      { icon: 'H', text: 'HSPA: tezroq 3G (14 Mbit/s gacha).' },
      { icon: 'H+', text: 'HSPA+: eng tez 3G (42 Mbit/s gacha).' },
      { icon: '4G / LTE', text: 'Bir xil narsa: ba’zi telefonlar 4G, boshqalari LTE deb ko‘rsatadi.' },
      { icon: '4G+ / LTE+', text: 'LTE-Advanced: bir vaqtda bir nechta 4G kanali (tashuvchilarni birlashtirish).' },
      { icon: '5GE', text: 'LTE-Advanced uchun reklama nomi. Bu 5G emas.' },
      { icon: '5G', text: 'Past yoki o‘rta diapazondagi 5G.' },
      { icon: '5G+ · 5G UW', text: 'mmWave yoki keng o‘rta diapazondagi 5G: eng tez, eng qisqa masofa.' },
      { icon: 'VoLTE · HD', text: 'Qo‘ng‘iroqlaringiz 4G orqali ma’lumot sifatida, HD tovushda o‘tadi.' },
      { icon: 'R', text: 'Rouming: siz boshqa operator tarmog‘idasiz.' },
      { icon: 'SOS', text: 'Faqat favqulodda qo‘ng‘iroqlar: operatoringiz qamrovda yo‘q, lekin boshqasi bor.' },
    ],
    speedsHint: 'Har bir avlodning odatiy haqiqiy yuklab olish tezligi va 5 MB qo‘shiq qancha vaqt olishi.',
    song: (time) => `5 MB qo‘shiq: ${time}`,
    terms: [
      { term: 'SIM', text: 'Abonent identifikatori (IMSI) va maxfiy kalit saqlanadigan kichik aqlli karta; tarmoq ular yordamida haqiqatan siz ekaningizni tekshiradi.' },
      { term: 'Tayanch stansiya', text: 'Minoraning radio uskunasi: BTS (2G), NodeB (3G), eNodeB (4G), gNodeB (5G).' },
      { term: 'Sota', text: 'Minoraning bitta antennasi xizmat qiladigan hudud. Yonma-yon ko‘plab sotalar tarmoqni tashkil qiladi: shuning uchun “uyali” deyiladi.' },
      { term: 'Handover', text: 'Harakatlanayotganingizda qo‘ng‘iroqni uzmasdan bir sotadan keyingisiga uzatish.' },
      { term: 'Backhaul', text: 'Minoradan operator tarmog‘igacha bo‘lgan aloqa: optik tola yoki mikroto‘lqinli radio antenna.' },
      { term: 'Yadro tarmog‘i', text: 'Operatorning “miyasi”: SIM kartalarni tekshiradi, telefonlar qayerdaligini biladi, qo‘ng‘iroqlar va internetni ulaydi.' },
      { term: 'Spektr', text: 'Operatorga foydalanish uchun litsenziya berilgan radiochastotalar, masalan 900 MHz yoki 3,5 GHz.' },
      { term: 'Polosa kengligi', text: 'Kanal qanchalik keng ekani: GSM da 200 kHz, LTE da 20 MHz, 5G da 100 MHz gacha. Kengrog‘i ko‘proq tashiydi.' },
      { term: 'dBm', text: 'Logarifmik shkaladagi quvvat: 0 dBm = 1 mW, har −10 dBm o‘n barobar zaifroq. Telefonlar taxminan −110 dBm da ham ishlaydi.' },
      { term: 'Kechikish', text: 'Ma’lumot borib-kelishi uchun ketadigan vaqt. Qo‘ng‘iroqlar, o‘yinlar va masofadan boshqarish uchun muhim.' },
      { term: 'Modulyatsiya', text: 'Radioto‘lqinning amplitudasi, chastotasi yoki fazasini o‘zgartirib, unga bitlarni yozish.' },
      { term: 'MIMO', text: 'Ikkala tomondagi bir nechta antenna bir kanalda bir vaqtda bir nechta oqim yuboradi.' },
      { term: 'Beamforming', text: 'Birga ishlaydigan ko‘plab kichik antennalar signalni fonar kabi bitta telefonga yo‘naltiradi.' },
      { term: 'Tashuvchilarni birlashtirish', text: 'Bitta telefon uchun bir vaqtda bir nechta kanaldan foydalanish: LTE+ / 4G+.' },
      { term: 'VoLTE · VoNR', text: '4G yoki 5G orqali internet paketlari sifatida o‘tadigan, tiniqroq tovushli telefon qo‘ng‘iroqlari.' },
      { term: 'Optik tola', text: 'Yorug‘lik chaqnashlarini tashiydigan shisha iplar; yorug‘lik to‘liq ichki qaytish tufayli ichida qoladi.' },
      { term: 'Sun’iy yo‘ldosh', text: 'Orbitadagi retranslyator. Geostatsionarlari 36 000 km balandlikda (har yo‘nalishga taxminan chorak soniya); past orbitalilari ancha yaqin va tezroq.' },
    ],
    model: 'Bu yerdagi masofalar, kuchlar va tezliklar soddalashtirilgan modeldan olingan: ular aniq haqiqiy qiymatlarni emas, narsalar o‘zini qanday tutishini ko‘rsatadi.',
  },
}
