import type { LearnBook } from './types'

/** Uzbek (O‘zbekcha) */
export const uzLearn: LearnBook = {
  basics: {
    title: 'Elektr qanday ishlaydi',
    intro:
      'Elektr simlar bo‘ylab harakatlanadigan juda-juda kichik zarrachalar — elektronlardan iborat. Ular faqat to‘liq halqa bo‘lgandagina harakatlanadi: batareyadan chiqib, qismlar orqali yana qaytib keladi. Har bir qismni tushunish uchun to‘rtta g‘oya kifoya. Keling, simlarni suv quvurlari deb tasavvur qilaylik!',
    voltage: {
      name: 'Kuchlanish',
      unit: 'volt (V)',
      text: 'Kuchlanish — bu itarish. U balanddagi suv bakidan keladigan suv bosimiga o‘xshaydi: bak qancha baland bo‘lsa, suv shuncha kuchli itaradi. Bitta AA batareya 1,5 V bilan itaradi, 9 V batareya esa olti barobar kuchli itaradi. Kuchlanish doim ikki nuqta orasida o‘lchanadi, masalan batareyaning + va − uchlari orasida.',
    },
    current: {
      name: 'Tok kuchi',
      unit: 'amper (A)',
      text: 'Tok kuchi — har soniyada bir joydan qancha elektr o‘tishi. U quvurdan qancha suv oqishiga o‘xshaydi. Katta oqimlar amperda (A), kichiklari milliamperda (mA) hisoblanadi: 1 A = 1000 mA. LEDga taxminan 20 mA yetarli, kichik chiroq esa taxminan 300 mA oladi.',
    },
    resistance: {
      name: 'Qarshilik',
      unit: 'om (Ω)',
      text: 'Qarshilik — elektr o‘tishi qanchalik qiyinligi. U tor quvurga o‘xshaydi: suv siqilib o‘tishi kerak, shuning uchun kamroq oqadi. Simning qarshiligi deyarli yo‘q, rezistorniki esa katta. Elektr qarshilikdan siqilib o‘tganda, energiyasining bir qismi issiqlikka, chiroqda esa yorug‘likka aylanadi.',
    },
    power: {
      name: 'Quvvat',
      unit: 'vatt (W)',
      text: 'Quvvat — elektr har soniyada qancha ish bajarishi: yorug‘lik, issiqlik, tovush yoki harakat hosil qilish. Uni topish uchun itarishni oqimga ko‘paytiring: vatt = volt × amper. 3 V va 0,3 A li chiroq 3 × 0,3 = 0,9 W ish bajaradi. Vatt juda ko‘p bo‘lsa, qism qizib ketadi va kuyishi mumkin.',
    },
    law: {
      title: 'Om qonuni: sirli qoida',
      idea: 'Volt, amper va om doim bog‘liq. Ikkitasini bilsangiz, uchinchisini hisoblab topasiz.',
      formulas: [
        { math: 'V = A × Ω', say: 'volt = amper × om' },
        { math: 'A = V ÷ Ω', say: 'amper = volt ÷ om' },
        { math: 'Ω = V ÷ A', say: 'om = volt ÷ amper' },
      ],
      rules: ['Ko‘proq itarish (volt) → ko‘proq oqim (amper).', 'Qiyinroq yo‘l (ko‘proq om) → kamroq oqim (amper).'],
      exampleTitle: 'Chiroq bilan sinab ko‘ring',
      steps: [
        { say: '3 V batareya va 10 Ω chiroq', math: '3 V ÷ 10 Ω = 0.3 A' },
        { say: '6 V batareya: ikki barobar itarish', math: '6 V ÷ 10 Ω = 0.6 A' },
        { say: '20 Ω chiroq: ikki barobar qiyin', math: '3 V ÷ 20 Ω = 0.15 A' },
      ],
    },
    units: [
      '1 A = 1000 mA (milli — mingdan bir degani)',
      '1 kΩ = 1000 Ω (kilo — ming degani)',
      'Bitta AA batareya 1,5 V beradi, ketma-ket ikkitasi esa 3 V',
      'amper = volt ÷ om',
      'vatt = volt × amper',
      'Kondensatorlar mikrofaradda (µF) o‘lchanadi: raqam qancha katta bo‘lsa, shuncha ko‘p zaryad saqlaydi',
    ],
  },
  labels: { like: 'Bu xuddi…', fact: 'Bilasizmi?', nowTitle: 'Hozir' },
  colorCode: {
    title: 'Ranglarni o‘qing',
    intro:
      'Rezistor raqam yozish uchun juda kichik, shuning uchun u rangli halqalar taqib yuradi. Har bir rang bitta raqamni bildiradi.',
    bands: [
      '1-halqa: birinchi raqam',
      '2-halqa: ikkinchi raqam',
      '3-halqa: nechta nol qo‘shish kerak',
      '4-halqa: qanchalik aniqligi',
    ],
    colors: ['Qora', 'Jigarrang', 'Qizil', 'To‘q sariq', 'Sariq', 'Yashil', 'Ko‘k', 'Binafsha', 'Kulrang', 'Oq'],
    gold: 'Oltin',
    tolerance: 'Oltin rang qiymati 5% ko‘p yoki kam bo‘lishi mumkinligini bildiradi.',
    zeros: (count) => (count === 0 ? 'nol qo‘shilmaydi' : `${count} ta nol qo‘shing`),
    result: (first, second, zeros, value) =>
      `${first} va ${second}, keyin ${zeros === 0 ? 'nol qo‘shilmaydi' : `${zeros} ta nol qo‘shing`}: ${value}`,
    chartTitle: 'Rang → raqam',
    tip: 'Uni oltin halqasi o‘ngda bo‘ladigan qilib ushlang, keyin ranglarni chapdan o‘qing.',
  },
  now: (volts, amps, ohms, watts) =>
    `Hozir ${volts} undan ${amps} o‘tkazmoqda, shuning uchun u ${watts} ish bajarmoqda.` +
    (ohms === null ? '' : ` Demak, uning qarshiligi taxminan ${ohms}.`),
  parts: {
    battery: {
      about: [
        'Batareya — zanjirning itaruvchisi. Uning ichidagi kimyoviy moddalar + va − uchlari orasida kuchlanish hosil qiladi.',
        'Har bir AA element taxminan 1,5 V beradi. Ketma-ket elementlarning itarishi qo‘shiladi: ikkitasi 3 V, oltitasi 9 V beradi.',
        'Tok faqat + dan qismlaringiz orqali yana − ga qaytadigan to‘liq halqa bo‘lgandagina oqadi.',
        'Hech qachon + ni − ga shunchaki sim bilan ulamang. Bu qisqa tutashuv: amper juda kattalashadi va batareya qiziydi.',
      ],
      like: 'Bu xuddi suvni quvurlar halqasi bo‘ylab haydaydigan nasosga o‘xshaydi. Volt ko‘proq — nasos kuchliroq.',
      fact: 'Birinchi batareyani 1800-yilda Alessandro Volta orasiga sho‘r mato qo‘yilgan rux va mis disklar ustunidan yasagan. Volt uning nomi bilan atalgan!',
    },
    solar: {
      about: [
        'Quyosh paneli yorug‘likni elektrga aylantiradi. Uning harakatlanuvchi qismlari yo‘q va unga yorug‘lik tushib tursa, hech qachon tugamaydi.',
        'Yorug‘lik ko‘paysa, volt ham ko‘payadi. Charaqlagan quyoshda bu panel taxminan 6 V beradi, soyada kamroq, qorong‘ida esa hech narsa bermaydi.',
        'U faqat kichik tok bera oladi, shuning uchun LEDlar, kichik dvigatellar va batareyalarni zaryadlash uchun juda mos.',
      ],
      like: 'Bu xuddi o‘simlik bargiga o‘xshaydi: ikkalasi ham quyosh nurini ushlab, foydalanadigan energiyaga aylantiradi.',
      fact: 'Koinotda rozetka yo‘q, shuning uchun sun’iy yo‘ldoshlar va Xalqaro kosmik stansiya elektrni katta quyosh panellari bilan hosil qiladi.',
    },
    arduino: {
      about: [
        'Arduino Uno — platadagi kichik kompyuter. Unga kichik dastur berasiz, u esa chiqishlarini yoqib-o‘chiradi.',
        'Chiqish yoniq bo‘lsa, 5 V beradi. O‘chiq bo‘lsa, 0 V beradi. 5V va GND pinlari kichik qismlarni ham quvvatlay oladi.',
        'Chiqish xavfsiz holda taxminan 20 mA, ko‘pi bilan 40 mA bera oladi. Shuning uchun chiqishdagi LEDga amperni kichik tutish uchun rezistor kerak.',
        'Dvigatellarga chiqish bera oladiganidan ancha ko‘p tok kerak, shuning uchun ularga tranzistor yordam berishi kerak.',
      ],
      like: 'Bu xuddi robotning miyasiga o‘xshaydi: u har bir chiroq, buzzer yoki dvigatel qachon yonishini hal qiladi.',
      fact: 'Arduino 2005-yilda Italiyada san’at va dizayn talabalari uchun yaratilgan. U ijodkorlari uchrashishni yoqtirgan kafe nomi bilan atalgan.',
    },
    nano: {
      about: [
        'Arduino Nano — bosh barmog‘ingizdek uzunlikdagi kichik Arduino. U Uno bilan bir xil dasturlarni bajaradi.',
        'Uning chiqishlari yoniq bo‘lganda 5 V, o‘chiq bo‘lganda 0 V beradi.',
        'Har bir chiqish atigi taxminan 20 mA beradi, shuning uchun har bir LED bilan rezistor, dvigatellar uchun esa tranzistor ishlating.',
      ],
      like: 'Bu xuddi Unoning ukasiga o‘xshaydi: tanasi kichikroq, miyasi bir xil.',
      fact: 'Nano shunchalik kichikki, to‘g‘ridan-to‘g‘ri maketlash platasiga tiqiladi va ustalar uni robotlar, kostyumlar va o‘yinchoqlar ichiga yashiradi.',
    },
    mega: {
      about: [
        'Arduino Mega — ko‘p pinli katta Arduino: 54 ta yoq/o‘chir pin va kuchlanishni o‘qiy oladigan 16 ta kirish.',
        'Uning pinlari xuddi Uno kabi 5 V da ishlaydi.',
        'Har bir chiqish baribir atigi taxminan 20 mA beradi, barcha chiqishlar birgalikda esa faqat taxminan 200 mA ni bo‘lishadi. Dvigatel kabi katta narsalarga o‘z quvvati kerak.',
      ],
      like: 'Bu xuddi o‘yinchoq sintezatordan ancha ko‘p klavishli pianinoga o‘xshaydi: ancha katta kuylarni chalasiz.',
      fact: 'Uyda yasalgan ko‘plab 3D printerlarni Arduino Mega boshqaradi, chunki printerga dvigatellari, isitgichlari va datchiklari uchun ko‘p pin kerak.',
    },
    esp32: {
      about: [
        'ESP32 — Wi-Fi va Bluetoothli tezkor kichik plata, shuning uchun loyihangiz telefon yoki internet bilan gaplasha oladi.',
        'Uning pinlari 5 V emas, 3,3 V da ishlaydi. Chiqish yoniq bo‘lganda 3,3 V beradi.',
        'Uning pinlariga hech qachon 5 V bermang, bu mikrosxemani buzishi mumkin. Har bir chiqish xavfsiz holda atigi taxminan 20 mA beradi, shuning uchun LEDlarga rezistor kerak.',
      ],
      like: 'Bu xuddi miya va ratsiya bir joyda bo‘lganiga o‘xshaydi: u o‘ylay oladi va havo orqali xabar ham yubora oladi.',
      fact: 'ESP32 ichida ikkita “miya” (yadro) bor, shuning uchun u bir vaqtda ikki ishni bajara oladi, masalan Wi-Fi orqali gaplashib turib datchikni o‘qish.',
    },
    esp8266: {
      about: [
        'ESP8266 NodeMCU — Wi-Fi o‘rnatilgan kichik, arzon plata. U datchik ko‘rsatkichlarini saytga yuborishi yoki telefoningizdan chiroqni yoqishi mumkin.',
        'Uning pinlari 3,3 V ishlatadi. Pinga 5 V berish unga zarar yetkazishi mumkin.',
        'Chiqish faqat kichik tok, taxminan 12 mA bera oladi, shuning uchun LED bilan doim rezistor ishlating.',
      ],
      like: 'Bu xuddi kichkina pochtachiga o‘xshaydi: u loyihangizdan xabarlarni Wi-Fi orqali yetkazadi.',
      fact: '2014-yilda ESP8266 chiqqanda Wi-Fi shunchalik arzonlashdiki, butun dunyodagi odamlar o‘zlarining aqlli uy qurilmalarini yasashni boshlashdi.',
    },
    pico: {
      about: [
        'Raspberry Pi Pico — oson kompyuter tili MicroPythonda dasturlanadigan kichik plata.',
        'Uning pinlari 3,3 V ishlatadi. Hech qachon uning piniga 5 V ni to‘g‘ridan-to‘g‘ri ulamang.',
        'Har bir chiqish bor-yo‘g‘i bir necha milliamper beradi, shuning uchun LED xavfsiz bo‘lishi uchun uning oldiga bir necha yuz omli rezistor qo‘ying.',
      ],
      like: 'Bu xuddi kalitlarni ham bosa oladigan cho‘ntak kalkulyatoriga o‘xshaydi: kichik, oddiy va tezkor.',
      fact: 'Pico atigi taxminan 4 dollar turadi, lekin u kosmonavtlarga Oyga qo‘nishda yordam bergan kompyuterdan minglab marta tezroq.',
    },
    microbit: {
      about: [
        'micro:bit — maktablar uchun yaratilgan cho‘ntak o‘lchamidagi plata. Unda 25 ta kichik LED, ikkita tugma va o‘rnatilgan datchiklar bor.',
        'Uning pinlari 3,3 V ishlatadi va atigi bir necha milliamper bera oladi. LED oldiga rezistor qo‘ying va dvigatelni hech qachon to‘g‘ridan-to‘g‘ri pinga ulamang.',
        'Uni boshqotirma bo‘laklaridek bir-biriga mos keladigan bloklar bilan yoki Python bilan dasturlash mumkin.',
      ],
      like: 'Bu xuddi aqlli nishonga o‘xshaydi: u chiroqlari bilan rasm ko‘rsata oladi va silkitganingizni sezadi.',
      fact: '2016-yilda Buyuk Britaniyada bolalarga taxminan bir million micro:bit bepul berildi, shunda bir yillik o‘quvchilarning hammasi dasturlashni boshlay oldi.',
    },
    raspberrypi: {
      about: [
        'Raspberry Pi — bank kartasidek kichik haqiqiy kompyuter. Ekran, klaviatura va sichqoncha qo‘shsangiz, o‘yin o‘ynab, Python yoza olasiz.',
        'Uning pinlari 3,3 V ishlatadi. Pinlaridan biriga 5 V berish uni buzishi mumkin.',
        'Har bir chiqish faqat kichik tok, taxminan 16 mA berishi kerak. LEDlarga rezistor, dvigatellarga esa tranzistor yoki drayver plata kerak.',
      ],
      like: 'Bu xuddi cho‘ntagingizga sig‘adigan qilib kichraytirilgan butun stol kompyuteriga o‘xshaydi.',
      fact: 'Raspberry Pi bolalarga dasturlashni o‘rganishga yordam berish uchun yaratilgan va dunyo bo‘ylab o‘nlab million dona sotilgan.',
    },
    aiBoard: {
      about: [
        'SI platasi ichida til modeli deb ataladigan yordamchi bor: juda ko‘p matn o‘qigan kompyuter dasturi, shuning uchun u so‘zlaringizni tushunib, javob yoza oladi.',
        'Ollama — modelni internetda emas, o‘z kompyuteringizda ishlatadigan bepul ilova. So‘zlaringiz uyda qoladi.',
        'Biror narsa so‘rasangiz, SI har bir chiqish uchun yoqish, miltillash yoki so‘ndirish kabi dasturni tanlaydi va plata uni bajaradi. U faqat chiqishlarda bor dasturlarni tanlay oladi.',
        'Sun’iy intellekt xato qilishi mumkin. U haqiqatda nima qilganini tekshirish uchun chiqishlar va qismlarga qarang.',
      ],
      like: 'Bu xuddi do‘stingizdan kalitlarni siz uchun bosishni so‘rashga o‘xshaydi: siz nima xohlashingizni aytasiz, do‘stingiz bosadi.',
      fact: 'Til modeli odamdek o‘ylamaydi. U keyingi so‘zni qayta-qayta, juda tez taxmin qiladi.',
    },
    switch: {
      about: [
        'O‘chirgich halqadagi oraliqni ochadi yoki yopadi. Yopiq (yoniq) bo‘lsa, tok oqadi. Ochiq (o‘chiq) bo‘lsa, halqa uziladi va hammasi to‘xtaydi.',
        'O‘chirgich elektr hosil qilmaydi. U faqat uni o‘tkazadi yoki to‘xtatadi. Yopiq bo‘lganda deyarli qarshiligi yo‘q.',
        'U boshqarmoqchi bo‘lgan qismingiz bilan bitta halqada bo‘lishi kerak.',
      ],
      like: 'Bu xuddi ko‘tarma ko‘prikka o‘xshaydi: tushirilganda mashinalar o‘tadi, ko‘tarilganda hech kim o‘tolmaydi.',
      fact: 'Devoringizdagi chiroq o‘chirgichi aynan shunday ishlaydi. U devor ichida yashiringan simdagi oraliqni ochib-yopadi.',
    },
    button: {
      about: [
        'Tugma halqani faqat siz bosib turganingizda yopadi. Qo‘yib yuborsangiz, prujina uni yana ochadi.',
        'Bosilgan paytda tok deyarli qarshiliksiz oqadi. Qo‘yib yuborilganda tok umuman oqmaydi.',
        'Shuning uchun tugmalar eshik qo‘ng‘iroqlari, o‘yin pultlari va klaviatura tugmalarida ishlatiladi.',
      ],
      like: 'Bu xuddi eshik qo‘ng‘irog‘iga o‘xshaydi: u faqat barmog‘ingiz ustida turganda jiringlaydi.',
      fact: 'Kompyuter klaviaturasining har bir tugmasi ostida kichik tugmacha bor va kompyuter ularning hammasini har soniyada ko‘p marta tekshiradi.',
    },
    dimmer: {
      about: [
        'Yorug‘lik sozlagich, ya’ni potensiometr — dastakni burab o‘zgartiriladigan rezistor.',
        'Ko‘paytirsangiz, qarshiligi kamayadi, ko‘proq amper oqadi va chiroq yorqinroq yonadi. Kamaytirsangiz, qarshilik ortadi, kamroq amper oqadi va chiroq xiralashadi.',
        'Bu qo‘lingizdagi Om qonuni: bir xil voltda ko‘proq om kamroq amper beradi.',
      ],
      like: 'Bu xuddi suv jo‘mragiga o‘xshaydi: keng ochsangiz, ko‘p suv oqadi, ozgina yopsangiz, faqat ingichka oqim chiqadi.',
      fact: 'Ko‘plab radio va elektrogitaralardagi ovoz balandligi dastagi ham xuddi shunday qism — potensiometr.',
    },
    resistor: {
      about: [
        'Rezistor elektr oqishini qiyinlashtiradi. Uning om (Ω) dagi raqami qanchalik qiyinligini aytadi: 10 Ω — ozgina, 1000 Ω (1 kΩ) — ko‘p.',
        'Undan amperni kichik tutish va LED kabi nozik qismlarni himoya qilish uchun foydalanamiz.',
        'Misol: 3 V batareya va 100 Ω rezistor 3 ÷ 100 = 0,03 A, ya’ni 30 mA tok o‘tkazadi.',
        'U ushlab qolgan energiya issiqlikka aylanadi, shuning uchun vatt juda ko‘p bo‘lsa, rezistor qiziydi.',
      ],
      like: 'Bu xuddi gavjum maktabdagi tor eshikka o‘xshaydi: bir vaqtda faqat bir nechta bola siqilib o‘ta oladi.',
      fact: 'Rezistordagi rangli halqalar — sirli kod. Jigarrang, qora, jigarrang 1, 0 va yana bitta nol degani: 100 Ω!',
    },
    capacitor: {
      about: [
        'Kondensator elektr zaryadini qisqa vaqt saqlab, keyin qaytaradi. Kuchlanish zaryadni itarganda to‘ladi, chiqib ketish uchun yo‘l bo‘lganda bo‘shaydi.',
        'Uning o‘lchami mikrofaradda (µF) o‘lchanadi. Raqam katta bo‘lsa, ko‘proq zaryad saqlaydi, shuning uchun to‘lishi uzoqroq davom etadi va chiroqni uzoqroq yoqib turadi.',
        'Uni rezistor orqali to‘ldirish sekinlashtiradi: om ko‘p bo‘lsa, sekinroq to‘ladi.',
        'Bu turdagisining + va − tomoni bor va 16 V gacha chidaydi, shuning uchun uni to‘g‘ri tomoni bilan ulang.',
      ],
      like: 'Bu xuddi jo‘mrak ostidagi chelakka o‘xshaydi: u to‘ladi, keyin uni to‘kishingiz mumkin. Kattaroq chelak — ko‘proq µF — ko‘proq sig‘diradi.',
      fact: 'Fotoapparat chaqnog‘i kondensatordan foydalanadi. U sekin to‘ladi, keyin juda yorqin chaqnash uchun butun zaryadini bir zumda chiqaradi.',
    },
    diode: {
      about: [
        'Diod tokni faqat bir tomonga, + tomonidan − tomoniga o‘tkazadi. Teskari aylantirilsa, tokni to‘sadi.',
        'Tok o‘tkaza boshlashi uchun unga taxminan 0,7 V lik kichik itarish kerak.',
        'Diodlar zanjirlarni teskari qo‘yilgan batareyalardan himoya qiladi. Dioddagi chiziq uning − uchini belgilaydi.',
      ],
      like: 'Bu xuddi bir tomonlama eshikka yoki qonni faqat bir yo‘nalishda o‘tkazadigan yurak klapanlariga o‘xshaydi.',
      fact: 'LED — yorug‘lik chiqaradigan maxsus diod. Shuning uchun LED ham faqat bir tomoni bilan ishlaydi!',
    },
    transistor: {
      about: [
        'Tranzistor — harakatlanuvchi qismlari yo‘q elektron kalit. Uning uchta oyog‘i bor: B (baza), C (kollektor) va E (emitter).',
        'B ga kirgan kichik tok C dan E ga taxminan 100 barobar katta tokni boshqaradi. Shunday qilib, B ga 3 mA berilsa, 300 mA gacha oqishi mumkin — dvigatel uchun yetarli.',
        'B uyg‘onishi uchun taxminan 0,7 V kerak va u tokni doim rezistor orqali olishi kerak.',
        'Kuchsiz plata chiqishi katta dvigatel yoki yorqin chiroqni shunday yoqadi.',
      ],
      like: 'Bu xuddi ulkan suv quvuridagi kichkina dastakka o‘xshaydi: barmoqlaringizning ozgina burishi ulkan suv oqimini boshqaradi.',
      fact: 'Telefon ichidagi mikrosxemada milliardlab tranzistor bor, har biri chang zarrasidan ancha kichik va hammasi juda tez yonib-o‘chadi.',
    },
    fuse: {
      about: [
        'Saqlagich — xavfsizlik qo‘riqchisi. Uning ichida tokni deyarli qarshiliksiz o‘tkazadigan juda ingichka sim bor.',
        'Uning raqami u qancha amperga chidashini aytadi, masalan 0,5 A. Ko‘proq amper oqsa, ingichka sim shunchalik qiziydiki, erib, halqani uzadi.',
        'Bu simlar yoki batareyalar xavfli darajada qizishidan oldin tokni to‘xtatadi. Kuygan saqlagichni almashtirish kerak, lekin avval muammoni tuzating!',
      ],
      like: 'Bu xuddi zanjirdagi ataylab tanlangan eng zaif halqaga o‘xshaydi: juda qattiq tortsangiz, u birinchi uziladi va qolganini asraydi.',
      fact: 'Avtomobilda butun bir saqlagichlar qutisi bor: chiroqlar, radio va oynalar uchun alohida, shunda bitta muammo hammasiga zarar yetkaza olmaydi.',
    },
    lamp: {
      about: [
        'Chiroq ichida tola deb ataladigan juda ingichka sim bor. Tok undan siqilib o‘tganda, sim shunchalik qiziydiki, nur socha boshlaydi.',
        'Bu chiroqning qarshiligi taxminan 10 Ω. 3 V da Om qonuni 3 ÷ 10 = 0,3 A va 3 × 0,3 = 0,9 W beradi: chiroyli yorqin nur.',
        '1,5 V da xira yonadi. 9 V da esa juda ko‘p amper oqadi va tola kuyib ketadi.',
        'LEDdan farqli o‘laroq, chiroq har ikki tomonga ulanganda ham ishlaydi.',
      ],
      like: 'Bu xuddi toster ichidagi qizigan simlarga o‘xshaydi, faqat ancha issiqroq, shuning uchun yorqin sariq-oq nur sochadi.',
      fact: 'Eski lampochkalar elektrning faqat kichik qismini yorug‘likka aylantiradi, ko‘p qismi issiqlikka ketadi. Shuning uchun ancha kam isrof qiladigan LEDlar ularning o‘rnini egallamoqda.',
    },
    led: {
      about: [
        'LED (yorug‘lik diodi) tok uning + oyog‘idan − oyog‘iga oqqanda yonadi. Teskari bo‘lsa, qorong‘i qoladi.',
        'U yonishi uchun taxminan 2 V kerak va u faqat kichik tok xohlaydi: taxminan 20 mA (0,02 A).',
        'Ortiqcha amper uni bir zumda kuydiradi, shuning uchun amperni kichik tutish uchun halqaga doim rezistor qo‘yamiz.',
        'Misol: 9 V batareya va 470 Ω rezistor bilan taxminan (9 − 2) ÷ 470 = 0,015 A, ya’ni 15 mA oqadi. Xavfsiz va yorqin!',
      ],
      like: 'Bu xuddi bir qultum suv yetarli bo‘ladigan kichik o‘simlikka o‘xshaydi: kichik tok uni xursand qiladi, toshqin esa buzadi.',
      fact: 'Ko‘k LEDni ixtiro qilish shunchalik qiyin bo‘lganki, uni yaratgan olimlar 2014-yilda Nobel mukofotini olishgan. Ko‘k rang bilan LEDlar nihoyat oq yorug‘lik bera oldi.',
    },
    motor: {
      about: [
        'Dvigatel elektrni aylanishga aylantiradi. Uning ichida bir-birini itaradigan magnitlar va sim g‘altaklari bor.',
        'Volt ko‘paysa, tezroq aylanadi. Bu dvigatel taxminan 3 V ni yoqtiradi: kam bo‘lsa, zo‘rg‘a aylanadi, ko‘p bo‘lsa, juda tez aylanib qiziydi.',
        'Unga ko‘p tok kerak. Uning qarshiligi atigi taxminan 4 Ω, shuning uchun 3 V taxminan 0,75 A beradi — plata chiqishi bera oladiganidan ancha ko‘p. Tranzistor ishlating.',
        'Simlarini almashtirsangiz, teskari tomonga aylanadi.',
      ],
      like: 'Bu xuddi magnitlar itaradigan karuselga o‘xshaydi: itarish qancha kuchli (ko‘proq volt) bo‘lsa, shuncha tez aylanadi.',
      fact: 'Elektromobillar, dronlar va kir yuvish mashinalari dvigatellardan foydalanadi. Hatto telefoningiz ham noto‘g‘ri markazlangan yukni aylantiradigan kichik dvigatel bilan titraydi.',
    },
    buzzer: {
      about: [
        'Buzzer elektrni tovushga aylantiradi. Uning ichidagi yupqa plastinka juda tez oldinga-orqaga tebranadi, tebrangan havo esa qulog‘ingizga signal bo‘lib yetadi.',
        'Unga ozgina tok kerak: u taxminan 15 mA da ovoz chiqara boshlaydi, ko‘proq tok esa balandroq ovoz beradi.',
        'Juda ko‘p tok, taxminan 60 mA dan ortiq, unga zarar yetkazishi mumkin.',
      ],
      like: 'Bu xuddi har soniyada minglab marta o‘zi chaladigan kichkina nog‘oraga o‘xshaydi.',
      fact: 'Mikroto‘lqinli pechlar, budilniklar va tutun signalizatsiyalari sizni chaqirish uchun buzzerdan foydalanadi. Tutun signalizatsiyasi chuqur uyqudan uyg‘otadigan darajada baland.',
    },
    servo: {
      about: [
        'Servo — 0° dan 180° gacha aniq burchakka buriladigan va o‘sha holatda turadigan dvigatel.',
        'Uning uchta simi bor: quvvat uchun + va − (taxminan 5 V) hamda signal uchun S. Katta tokni quvvat simlari tashiydi.',
        'S simiga deyarli tok kerak emas. U servoga qayerga qarashni soniyasiga taxminan 50 marta qisqa impulslar bilan aytadi: qisqa impuls bir chetni, uzunroq impuls ikkinchi chetni bildiradi.',
      ],
      like: 'Bu xuddi qayerni ko‘rsatishini aniq aytib bera oladigan soat miliga o‘xshaydi.',
      fact: 'Robot qo‘llar, masofadan boshqariladigan mashinalar va model samolyotlar burilish, ushlash va qanot qopqoqlarini harakatlantirish uchun servolardan foydalanadi.',
    },
    ldr: {
      about: [
        'Yorug‘lik datchigi, ya’ni LDR (fotorezistor) — yorug‘likka qarab o‘zgaradigan rezistor.',
        'Qorong‘ida uning qarshiligi katta, taxminan 20 000 Ω, shuning uchun juda kam tok oqadi. Yorqin yorug‘likda u taxminan 200 Ω ga tushadi va ancha ko‘p tok oqadi.',
        'Uni LED yoki plata kirishi bilan bitta halqaga qo‘ysangiz, zanjiringiz qanchalik yorug‘ ekanini biladi.',
      ],
      like: 'Bu xuddi ustiga qancha quyosh tushsa, shuncha keng ochiladigan eshikka o‘xshaydi.',
      fact: 'Ko‘plab ko‘cha chiroqlarida yorug‘lik datchigi bor, shuning uchun ular qorong‘i tushganda o‘zi yonadi.',
    },
    thermistor: {
      about: [
        'Termistor — issiqlikka qarab o‘zgaradigan rezistor. Bu turdagisi isigan sari qarshiligi kamayadi.',
        'Xona haroratida (25 °C) uning qarshiligi taxminan 10 000 Ω (10 kΩ). Isitsangiz, omi kamayadi va ko‘proq amper oqa oladi.',
        'Bu o‘zgarishni o‘lchash narsa qanchalik issiq ekanini aytadi.',
      ],
      like: 'Bu xuddi asalga o‘xshaydi: sovuq asal quyuq va sekin, iliq asal esa oson oqadi.',
      fact: 'Raqamli termometrlar, muzlatgichlar va telefon batareyalari haroratni kuzatish uchun termistorlardan foydalanadi.',
    },
    tilt: {
      about: [
        'Qiyalik o‘chirgichi ichida kichkina metall sharcha bor. Uni qiyshaytirsangiz, sharcha ikki metall kontakt ustiga dumalab borib, halqani yopadi.',
        'Uni yana tik qo‘ysangiz, sharcha dumalab ketadi, halqa ochiladi va tok to‘xtaydi.',
        'Bu bosmaydigan o‘chirgich: ishni og‘irlik kuchi bajaradi.',
      ],
      like: 'Bu xuddi stakandagi sharchaga o‘xshaydi: stakanni qiyshaytirsangiz, sharcha narigi tomonga dumalaydi.',
      fact: 'Ba’zi o‘yinchoqlar ichidagi qiyalik o‘chirgichi tufayli qiyshaytirganda yoki silkitganda yonadi yoki ovoz chiqaradi.',
    },
    reed: {
      about: [
        'Magnitli o‘chirgich, ya’ni gerkon — kichik shisha naychaga kavsharlangan ikkita ingichka metall plastinka.',
        'Magnit yaqinlashganda plastinkalar bir-biriga tortilib tegadi va halqani yopadi. Magnitni olib ketsangiz, ular ajraladi va tok to‘xtaydi.',
        'Unga o‘z quvvati kerak emas: ishni magnit bajaradi.',
      ],
      like: 'Bu xuddi magnit yaqinlashtirilganda bir-biriga sakraydigan ikkita qog‘oz qisqichga o‘xshaydi.',
      fact: 'Qo‘riqlash signalizatsiyalari eshik romiga gerkon, eshikka esa magnit o‘rnatadi. Eshik ochilganda magnit uzoqlashadi va signalizatsiya buni biladi!',
    },
    tempSensor: {
      about: [
        'Harorat datchigi moduli qanchalik issiq yoki sovuq ekanini o‘lchaydi.',
        'Uning uchta pini bor: quvvat uchun + va − hamda signal uchun S. Qancha issiq bo‘lsa, S dagi kuchlanish shuncha yuqori.',
        'S ni A0 kabi plata kirishiga ulang, plata haroratni raqam sifatida o‘qiy oladi. Modul atigi bir necha milliamper ishlatadi.',
      ],
      like: 'Bu xuddi qizil chiziq ko‘rsatish o‘rniga voltda gapiradigan termometrga o‘xshaydi.',
      fact: 'LM35 deb ataladigan mashhur datchik har bir gradusga 10 millivolt (0,01 V) o‘zgaradi, shuning uchun 25 °C da 0,25 V beradi.',
    },
    ultrasonic: {
      about: [
        'Masofa datchigi odamlar eshita olmaydigan darajada baland chiyillash yuboradi, keyin aks-sadoni tinglaydi.',
        'Aks-sado qancha tez qaytsa, narsa shuncha yaqin. Bu yerda yaqinroq narsalar S da kattaroq kuchlanish beradi.',
        'Uni + va − bilan quvvatlang, keyin masofani o‘qish uchun S ni plata kirishiga ulang.',
      ],
      like: 'Bu xuddi g‘orda baqirib, aks-sadoni kutishga yoki qorong‘ida yo‘l topadigan ko‘rshapalakka o‘xshaydi.',
      fact: 'Ko‘rshapalaklar va delfinlar ovqatni shunday topadi, mashinalar esa parkovkada devorga yaqinlashganda signal berish uchun xuddi shu usuldan foydalanadi.',
    },
    pir: {
      about: [
        'Harakat datchigi (PIR) odamlar va uy hayvonlari kabi iliq tanalar chiqaradigan ko‘rinmas issiqlik nurini — infraqizil nurni sezadi.',
        'Uning oldida iliq narsa harakatlansa, S pini yuqori kuchlanishga yonadi. Hech narsa harakatlanmasa, S taxminan 0 V da qoladi.',
        'U faqat yoniq yoki o‘chiq bo‘ladi, shuning uchun chiroq va signalizatsiyalarni yoqish uchun juda mos.',
      ],
      like: 'Bu xuddi kimdir o‘tib ketganda uyg‘onadigan qo‘riqchi itga o‘xshaydi.',
      fact: 'Ko‘plab yo‘laklar va hammomlardagi chiroqlar faqat kimdir bo‘lganda yonish uchun PIR datchiklardan foydalanadi, bu elektrni tejaydi.',
    },
    soundSensor: {
      about: [
        'Ovoz datchigida kichkina mikrofon bor. Tovush — tebranayotgan havo, mikrofon esa bu tebranishni kuchlanishning kichik o‘zgarishlariga aylantiradi.',
        'Tovush qancha baland bo‘lsa, S dagi kuchlanish shuncha katta.',
        'S ni plata kirishiga ulang va qarsak chalganda yonadigan chiroq yasay olasiz.',
      ],
      like: 'Bu xuddi zanjiringiz uchun quloqqa o‘xshaydi.',
      fact: 'Tovush havoda soniyasiga taxminan 343 metr yuradi. Yorug‘lik ancha tez, shuning uchun chaqmoqni momaqaldiroqni eshitishdan oldin ko‘rasiz.',
    },
    gasSensor: {
      about: [
        'Tutun datchigida kichkina isitgich va tutun yoki gaz tekkanda qarshiligi o‘zgaradigan maxsus material bor.',
        'Tutun yoki gaz ko‘paysa, S dagi kuchlanish kattalashadi. Isitgichi tufayli haqiqiysi iliq bo‘ladi va bu normal.',
        'Bu laboratoriyada u o‘rganish uchun. Haqiqiy uylarga to‘g‘ri tutun signalizatsiyasi kerak.',
      ],
      like: 'Bu xuddi zanjiringiz uchun tutunni hidlay oladigan burunga o‘xshaydi.',
      fact: 'Maishiy gazning o‘z hidi yo‘q! Unga ataylab hidli kimyoviy modda qo‘shiladi, shunda gaz sizsa, odamlar darhol sezadi.',
    },
    soilSensor: {
      about: [
        'Tuproq datchigining gul tuvagiga tiqiladigan ikkita metall oyog‘i bor. Nam tuproq elektrni quruq tuproqdan ancha oson o‘tkazadi.',
        'Tuproq namroq bo‘lsa, S da kattaroq, quruqroq bo‘lsa, kichikroq kuchlanish bo‘ladi.',
        'Plata bilan chanqaganini aytadigan gul yasashingiz mumkin.',
      ],
      like: 'Bu xuddi nam-quruqligini tekshirish uchun barmog‘ingizni tuproqqa tiqishga o‘xshaydi, faqat elektr bilan.',
      fact: 'Mutlaqo toza suv elektrni deyarli o‘tkazmaydi! Tuproqdagi suv uni o‘tkazadi, chunki unda mayda minerallar va tuzlar aralashgan.',
    },
    touchSensor: {
      about: [
        'Tegish datchigi barmog‘ingizni hech qanday harakatlanuvchi tugmasiz sezadi. Tanangiz uning yuzasi yonidagi elektrni ozgina o‘zgartiradi va datchik buni sezadi.',
        'Tegib turganingizda S yuqori (yoniq) bo‘ladi. Qo‘yib yuborsangiz, S past (o‘chiq) bo‘ladi.',
        'Bunda juda kichik tok ishtirok etadi, sezish uchun juda kichik.',
      ],
      like: 'Bu xuddi telefon ekraniga o‘xshaydi: u bosilmasdan ham barmog‘ingiz borligini biladi.',
      fact: 'Telefon va planshet ekranlari ham shu g‘oyadan foydalanadi. Shuning uchun ularning ko‘pchiligi oddiy qo‘lqop kiyganingizda ishlamaydi.',
    },
    flameSensor: {
      about: [
        'Olov datchigida ko‘zimiz ko‘rmaydigan infraqizil nurni ko‘radigan qora ko‘z bor. Olov undan ko‘p chiqaradi.',
        'Alanga qancha katta va yaqin bo‘lsa, S dagi signal shuncha katta. Quvvatlash uchun + va − ni ulang, keyin S ni plata bilan o‘qing.',
        'Uni faqat kattalar bilan, yonadigan narsalardan uzoqda kichik sham bilan sinab ko‘ring.',
      ],
      like: 'Bu xuddi qorong‘ida ko‘ra oladigan mushuk ko‘zlariga o‘xshaydi, faqat iliq, yorug‘ narsalar uchun.',
      fact: 'Zavodlar shunday olov datchiklaridan foydalanadi, chunki ular yong‘inni hali tutun ko‘p bo‘lmasidan oldin sezadi.',
    },
    rainSensor: {
      about: [
        'Yomg‘ir datchigida metall chiziqlardan iborat ikkita taroqli plastinka bor. Ularning tishlari bir-birining orasida joylashgan, lekin hech qachon tegmaydi.',
        'Yomg‘ir tomchisi ikki tish ustiga tushsa, suv ozgina tok o‘tkazadi. Tomchilar ko‘paysa, ko‘proq o‘tadi, shuning uchun S dagi signal oshadi.',
        'Plastinka yonidagi kichik plata ho‘l plastinkani plata o‘qiy oladigan signalga aylantiradi.',
      ],
      like: 'Bu xuddi har bir tomchi bilan yangi taxta qo‘shiladigan ko‘prikka o‘xshaydi, toki ko‘p odam o‘ta olguncha.',
      fact: 'Ko‘plab mashinalarning old oynasida tozalagichlarni o‘zi yoqadigan yomg‘ir datchigi bor.',
    },
    waterSensor: {
      about: [
        'Bu datchikda yonma-yon uzun mis barmoqlar bor. Har ikkinchi barmoq S ga, oradagilari esa − ga ulangan.',
        'Suv barmoqlarni bir-biriga ulaydi. Suv qancha baland ko‘tarilsa, har bir barmoqning shuncha ko‘p qismini ulaydi va signal kattalashadi.',
        'Faqat tasmani botiring, hech qachon pinli qismini emas, va zanglamasligi uchun ishlatgandan keyin quriting.',
      ],
      like: 'Bu xuddi stakanda turib, stakan qanchalik to‘laligini aytadigan chizg‘ichga o‘xshaydi.',
      fact: 'Bunday datchiklar akvarium, gul tagligi yoki yomg‘ir bochkasi to‘lib ketayotganini ogohlantiradi.',
    },
    humiditySensor: {
      about: [
        'Havoda doim ko‘rib bo‘lmaydigan darajada mayda zarrachalar holida ozgina suv bor. Namlik uning qanchaligini aytadi: 0 % — juda quruq, 100 % — bulutdek nam.',
        'Ko‘k quti ichida havodan suvni shimib oladigan kichik qism bor va bu undan tok o‘tishi qanchalik osonligini o‘zgartiradi.',
        '+ va − ni ulang, S havo qanchalik namligini aytadi. Issiq dushdan keyin hammomdagi havo 90 % va undan ham ko‘proqqa yetishi mumkin!',
      ],
      like: 'Bu xuddi havo qanchalik nam ekanini sezadigan gubkaga o‘xshaydi.',
      fact: 'Muzeylar namlikni kun bo‘yi tekshiradi, chunki juda nam yoki juda quruq havo eski rasmlarni yorib yuborishi mumkin.',
    },
    hallSensor: {
      about: [
        'Xoll datchigi — magnitni tegmasdan, havo orqali sezadigan kichkina mikrosxema.',
        'Magnitni yaqinlashtirsangiz, S yonadi. Uzoqlashtirsangiz, S o‘chadi. Ichida hech narsa harakatlanmaydi, shuning uchun u hech qachon yeyilmaydi.',
        'Boshqa datchik modullari kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi muzlatgich magnitining muzlatgichga tegmasdanoq tortishini sezishga o‘xshaydi.',
      fact: 'Velokompyuter Xoll datchigi va g‘ildirakdagi kichik magnitdan foydalanadi: magnit har o‘tganda bitta aylanishni sanaydi. Datchik 1879-yilda uning qanday ishlashini kashf etgan Edvin Xoll nomi bilan atalgan.',
    },
    irSensor: {
      about: [
        'To‘siq datchigining ikkita ko‘zi bor. Tiniq ko‘zi biz ko‘rmaydigan infraqizil nur sochadi. Qora ko‘zi uni ushlashni kutadi.',
        'Oldida biror narsa bo‘lsa, nur undan qaytib, qora ko‘zga tushadi va S yonadi.',
        'To‘q, xira narsalar oq, yaltiroq narsalardan kamroq nur qaytaradi, shuning uchun ular biroz yaqinroq kelishi kerak.',
      ],
      like: 'Bu xuddi g‘orda baqirib, aks-sadongiz qaytganini eshitishga o‘xshaydi.',
      fact: 'Robot changyutgichlar zinadan yiqilib tushmaslik uchun shunday datchiklardan foydalanadi. Telefon kamerasi bu nurni ko‘ra oladi: uni tiniq ko‘zga qarating!',
    },
    lineSensor: {
      about: [
        'Chiziq datchigi polga qaraydi. U ozgina nur sochadi va uning qanchasi qaytishini tekshiradi.',
        'Oq qog‘oz nurni yuqoriga qaytaradi. Qora chiziq uni yutib oladi, shuning uchun nur qaytmaydi va S yonadi.',
        'Ikkitasini robot ostiga, qora chiziqning ikki tomoniga qo‘ying — robot chiziqni o‘zi kuzatib yuradi.',
      ],
      like: 'Bu xuddi oyog‘ingizga qarab yo‘l bo‘ylab yurishga o‘xshaydi.',
      fact: 'Butun dunyodagi maktablar qora chiziqni kuzatadigan kichik robot mashinalar uchun poygalar o‘tkazadi.',
    },
    forceSensor: {
      about: [
        'Bosim datchigi — ikki yupqa qatlamdan iborat yassi taglik. Bosish ularni bir-biriga yaqinlashtiradi, shunda ko‘proq tok o‘tadi.',
        'Qattiqroq bossangiz, S dagi signal kattalashadi. U yengil tegishni kuchli siqishdan ajrata oladi.',
        'U qanchalik qattiq bosayotganingizni sezadi, lekin oshxona tarozisi emas: uning raqamlari taxminiy.',
      ],
      like: 'Bu xuddi gubkaga o‘xshaydi: qancha qattiq siqsangiz, shuncha ko‘p suv chiqadi.',
      fact: 'Ba’zi elektron baraban yostiqchalari ichida bosim datchiklari bor, shuning uchun qattiqroq ursangiz, baraban balandroq chalinadi.',
    },
    pulseSensor: {
      about: [
        'Yuragingiz har urganda barmoq uchingizga biroz ko‘proq qon oqib keladi, qon esa nurni yutadi.',
        'Datchik yashil nurini barmog‘ingizga yo‘naltiradi va qanchasi qaytishini o‘lchaydi. Har bir urishda nur pasayadi va S sakraydi.',
        'Sekin, tinch yurak yoki yugurishdan keyingi tez yurakni sinash uchun yurak urish tezligini suring. Bola yuragi ko‘pincha daqiqasiga 70 dan 110 martagacha uradi.',
      ],
      like: 'Bu xuddi qayiq yonidan o‘tayotgan to‘lqinlarni kuzatishga o‘xshaydi, faqat to‘lqinlar — sizning qoningiz.',
      fact: 'Aqlli soatlar yurak urishingizni aynan shunday, orqasidagi kichik yashil chiroqlar bilan o‘lchaydi.',
    },
    knockSensor: {
      about: [
        'Kichik silindr ichida o‘rtasida metall sterjeni bor prujina joylashgan. Taqillatish yoki silkinish prujinani tebratib, sterjenga tekkizadi.',
        'Har bir tegish kichik kalitni yopadi, shuning uchun S yonadi.',
        'Undan sirli taqillatish qulfi yoki kimdir siljitganini biladigan quti yasash uchun foydalaning.',
      ],
      like: 'Bu xuddi stolga urganingizda titraydigan jelega o‘xshaydi.',
      fact: 'Ba’zi avtomobil signalizatsiyalarida kimdir mashinaga urilganda signal chaladigan silkinish datchigi bor.',
    },
    slideSwitch: {
      about: [
        'Zinapoya o‘chirgichi, ya’ni o‘tish o‘chirgichining uchta oyog‘i bor. COM doim bir tomonga — A yoki B ga ulangan.',
        'Dastakni sursangiz, COM A dan B ga o‘tadi. Ikki yo‘ldan biri doim yoniq.',
        'Ikkitasi bitta zinapoya chirog‘ini tepadan va pastdan boshqara oladi. O‘chirgichlar orasida A ni A ga, B ni B ga ulang. Keyin istalganini bossangiz, chiroq o‘zgaradi!',
      ],
      like: 'Bu xuddi poyezdni u yoki bu yo‘lga yuboradigan temir yo‘l strelkasiga o‘xshaydi.',
      fact: 'Zinapoyasi bor deyarli har bir uyda shunday juft o‘chirgich bor: biri tepada, biri pastda.',
    },
    microSwitch: {
      about: [
        'Mikro-o‘chirgich — metall richagli kichkina o‘chirgich. Richagni ozgina bossangiz, chiqillaydi.',
        'Bosmaguningizcha COM NC (odatda yopiq) ga tegib turadi. Keyin u NO (odatda ochiq) ga o‘tadi.',
        'Robotlar ulardan devorni sezish uchun bamper sifatida, mashinalar esa eshik yopilganini bilish uchun foydalanadi.',
      ],
      like: 'Bu xuddi muzlatgich eshigi ichidagi, eshikni yopganingizda chiroqni o‘chiradigan tugmaga o‘xshaydi.',
      fact: 'Kompyuter sichqonchasining chiqillashi har bir tugma ostidagi mikro-o‘chirgichdan keladi.',
    },
    joystick: {
      about: [
        'Joystik — bittada ikkita dastak. Tayoqchani chapga-o‘ngga surish bir dastakni, yuqoriga-pastga surish esa ikkinchisini buradi.',
        '+ va − ni ulang. O‘ngga sursangiz X ko‘proq volt beradi, yuqoriga sursangiz Y ko‘proq volt beradi. O‘rtada har biri yarmini beradi.',
        'X ni servoga yoki plata kirishiga ulang — tayoqcha uni boshqaradi.',
      ],
      like: 'Bu xuddi mashinani boshqarish va pedallarini bosishni bitta bosh barmoq bilan qilishga o‘xshaydi.',
      fact: 'O‘yin pultlaridagi bosh barmoq tayoqchalari xuddi shunday ishlaydi.',
    },
    lemon: {
      about: [
        'Limon batareyasi — limonga tiqilgan mis tanga va rux bilan qoplangan mix. Nordon sharbat mayda zaryadli zarrachalarga ikki metall orasida harakatlanish imkonini beradi.',
        'Bitta limon taxminan 0,9 V beradi. Bir limonning misini keyingisining mixiga ulasangiz, voltlar qo‘shiladi: uchta limon taxminan 2,7 V beradi.',
        'Limonlar faqat juda kichik tok bera oladi. Bu qizil LEDni yoqishga yetadi, lekin chiroq yoki dvigatelga hech qachon yetmaydi.',
      ],
      like: 'Bu xuddi juda kuchsiz itaruvchilar jamoasiga o‘xshaydi: bittasi ko‘p narsa qila olmaydi, lekin qator bo‘lib ancha kuchli itaradi.',
      fact: 'Batareyani kartoshka, olma yoki hatto tuzlangan bodringdan ham yasash mumkin. Ishni metallar bajaradi: meva faqat zaryadlarga harakatlanishga imkon beradi.',
    },
    coinCell: {
      about: [
        'Tanga batareya — soat, mashina kaliti yoki kompyuterdagi kabi yassi 3 V batareya.',
        'U o‘lchamiga nisbatan ko‘p energiya saqlaydi, lekin uni faqat sekin chiqara oladi. Katta yuklama uning voltini keskin tushiradi.',
        'Shuning uchun u LEDni kunlab yoqa oladi, lekin dvigatelni aylantira olmaydi. Tanga batareyalarni kichik bolalardan uzoqda saqlang: uni yutish juda xavfli.',
      ],
      like: 'Bu xuddi juda ingichka naychali sharbat qutisiga o‘xshaydi: ichida ko‘p, lekin sekin chiqadi.',
      fact: 'CR2032 nomi uning o‘lchamini aytadi: diametri 20 mm, qalinligi 3,2 mm.',
    },
    dynamo: {
      about: [
        'Qo‘l generatori — dastakli kichik generator. Uning magnitlarini sim g‘altaklari yonidan aylantirish elektr hosil qiladi.',
        'Dastakni qancha tez aylantirsangiz, shuncha ko‘p volt hosil bo‘ladi. Aylantirishni to‘xtatsangiz, quvvat ham to‘xtaydi.',
        'Ichidagi tishli g‘ildiraklar kichik dvigatelni qo‘lingizdan ancha tez aylantiradi.',
      ],
      like: 'Bu xuddi faqat pedal bosganingizda yonadigan velosiped chirog‘iga o‘xshaydi.',
      fact: 'Katta elektr stansiyalari ham shunday ishlaydi, faqat ularning ulkan generatorlarini qo‘l emas, bug‘, shamol yoki suv aylantiradi.',
    },
    powerBank: {
      about: [
        'Power bank — zaryadlab olinadigan qutidagi katta batareya. U USB portidan xuddi telefon quvvatlagichi kabi barqaror 5 V beradi.',
        'Uning chiroqlari qanchalik to‘la ekanini ko‘rsatadi. U ko‘pi bilan 2 A beradi: biror qism ko‘proq olmoqchi bo‘lsa, xavfsizlik uchun tokni cheklaydi.',
        'Bu Arduino kabi platani kompyuterdan uzoqda quvvatlashning qulay va xavfsiz usuli.',
      ],
      like: 'Bu xuddi uyda to‘ldirib, sayohatda ichadigan suv idishiga o‘xshaydi.',
      fact: 'Ko‘pchilik power banklar ichida telefon va elektromobillarni quvvatlaydigan litiy elementlar bor.',
    },
    voltmeter: {
      about: [
        'Voltmetr voltni o‘lchaydi: ikki nuqta orasidagi itarish qanchalik katta ekanini.',
        'Uni qism yoniga, har tomonga bittadan sim qilib qo‘ying. Bu parallel ulash deyiladi. Uning + i batareyaning + iga yaqinroq tomonga ulanadi.',
        'Uning qarshiligi juda katta, taxminan 10 000 000 Ω, shuning uchun undan deyarli tok o‘tmaydi va u zanjiringizni o‘zgartirmaydi.',
        'Uni halqa ichiga qo‘ymang: uning ulkan qarshiligi tokni to‘xtatib qo‘yadi.',
      ],
      like: 'Bu xuddi suv quvuridagi manometrga o‘xshaydi: u suvni chiqarmasdan, qanchalik kuchli itarayotganini aytadi.',
      fact: 'Yangi AA batareya taxminan 1,5 V yoki biroz ko‘proq ko‘rsatadi, charchagani esa kamroq. Voltmetr qaysi batareyalar hali yaxshi ekanini aytib bera oladi.',
    },
    ammeter: {
      about: [
        'Ampermetr amperni o‘lchaydi: halqadan qancha tok oqayotganini.',
        'Uni halqa ichiga qo‘ying, shunda butun tok undan o‘tishi kerak bo‘ladi. Bu ketma-ket ulash deyiladi.',
        'Uning deyarli qarshiligi yo‘q, taxminan 0,01 Ω, shuning uchun u tokni sekinlashtirmaydi.',
        'Uni hech qachon to‘g‘ridan-to‘g‘ri batareyaga ulamang: deyarli qarshilik bo‘lmagani uchun xuddi qisqa tutashuvdagidek ulkan tok oqadi.',
      ],
      like: 'Bu xuddi quvurdagi suv hisoblagichiga o‘xshaydi: har bir tomchi undan o‘tishi kerak, shuning uchun u oqimni sanay oladi.',
      fact: 'Amper taxminan 200 yil oldin elektr va magnitlarni o‘rgangan fransuz olimi Andre-Mari Amper nomi bilan atalgan.',
    },
    segment: {
      about: [
        '7 segmentli displey raqamlarni 8 raqami shaklida joylashgan 7 ta kichik LED chiziq bilan ko‘rsatadi. Turli chiziqlarni yoqish 0 dan 9 gacha har bir raqamni hosil qiladi.',
        'Har bir chiziq — LED, shuning uchun har biriga taxminan 2 V, 10–20 mA atrofidagi kichik tok va rezistor kerak.',
        '8 ni ko‘rsatish uchun 7 ta chiziqning hammasi yonadi, shuning uchun u bitta chiziqdan taxminan 7 barobar ko‘p tok sarflaydi.',
      ],
      like: 'Bu xuddi gugurt cho‘plaridan raqam yasashga o‘xshaydi: cho‘plarni sursangiz, boshqa raqam hosil bo‘ladi.',
      fact: 'Mikroto‘lqinli pech soatlari, budilniklar va yoqilg‘i quyish shoxobchalari ko‘pincha 7 segmentli displeylardan foydalanadi. Ko‘plarida o‘nli nuqta uchun 8-LED sifatida kichik nuqta bor.',
    },
    lcd: {
      about: [
        'Belgili LCD harf va raqamlarni qatorlarda, ko‘pincha 16 harfdan 2 qatorda ko‘rsatadi.',
        'Uning harflari suyuq kristalning mayda nuqtalaridan iborat. Ular yorug‘lik chiqarmaydi: yorug‘likni to‘sadigan kichkina darpardalar kabi ishlaydi. Ularning ortidagi yoritgich LED ekranni yoritadi.',
        'Ekran qismiga atigi taxminan 1 mA kerak. Yoritgich esa ancha ko‘p, ko‘pincha o‘nlab milliamper sarflaydi. U odatda 5 V da ishlaydi va plata tomonidan boshqariladi.',
      ],
      like: 'Bu xuddi ko‘plab kichik jalyuzili derazaga o‘xshaydi: har biri yorug‘lik oldida qora nuqta hosil qilish uchun yopiladi.',
      fact: 'Ko‘plab kalkulyatorlar yoritgichsiz LCD ishlatadi. U shunchalik kam quvvat talab qiladiki, kichkina quyosh elementi yoki batareya uni yillab ishlata oladi.',
    },
    oled: {
      about: [
        'OLED ekran piksel deb ataladigan minglab kichik nuqtalardan iborat va har biri o‘z yorug‘ligini chiqaradi. Yoritgich kerak emas!',
        'Kichik 128 × 64 OLED da 8 192 ta piksel bor.',
        'Har bir yongan piksel ozgina tok sarflaydi, shuning uchun oq nuqtalarga to‘la ekran asosan qora ekrandan ko‘proq amper sarflaydi. Qora piksellar shunchaki o‘chiq.',
      ],
      like: 'Bu xuddi koshinlar o‘rniga mayda yorug‘ chiroqlardan yasalgan mozaika rasmga o‘xshaydi.',
      fact: 'Ko‘plab telefonlar va aqlli soatlarda OLED ekran bor. U yerda qora fon batareyani tejaydi, chunki qora piksellar o‘chirilgan.',
    },
    tft: {
      about: [
        'Rangli TFT ekran to‘liq rangli rasmlarni ko‘rsatadi. Har bir pikselning uchta kichik qismi bor: qizil, yashil va ko‘k. Ularni aralashtirish har qanday rangni hosil qiladi.',
        'TFT — yupqa plyonkali tranzistor degani: har bir kichik rangli nuqtaning uni yoqib-o‘chiradigan o‘z tranzistori bor.',
        'Unga LEDlardan iborat yoritgich kerak, shuning uchun u kichik OLED dan ko‘proq, ko‘pincha taxminan 50–100 mA tok sarflaydi.',
      ],
      like: 'Bu xuddi faqat qizil, yashil va ko‘k bo‘yoqli, millionlab mayda nuqtalarda aralashtirilgan ulkan bo‘yoq qutisiga o‘xshaydi.',
      fact: 'Telefon ekraniga bir tomchi suv tomizib, diqqat bilan qarang: u lupa kabi ishlaydi va mayda qizil, yashil, ko‘k nuqtalarni ko‘rishingiz mumkin!',
    },
    matrix: {
      about: [
        'Nuqtali matritsa — 8 ga 8 kabi qator va ustunlardagi LEDlar to‘ri. Kerakli nuqtalarni yoqish harflarni chizadi, ularni surish esa yuguruvchi yozuv hosil qiladi.',
        'Har bir nuqta taxminan 20 mA talab qiladigan LED. 8 × 8 to‘rning 64 ta nuqtasi bir vaqtda to‘liq yonsa, bu 1 A dan ko‘p bo‘lardi!',
        'Shuning uchun plata bir vaqtda bitta qatorni yoqadi, shunchalik tezki, ko‘zingiz butun rasmni ko‘radi. Kattaroq yozuvlarga baribir kuchli quvvat manbai kerak.',
      ],
      like: 'Bu xuddi stadiondagi olomonning “to‘lqin” qilishiga o‘xshaydi: har bir odam bir lahzaga turadi va rasm harakatlanayotgandek ko‘rinadi.',
      fact: 'Do‘konlar, avtobuslar va vokzallardagi yuguruvchi yozuvlar — LED nuqtali matritsalar. Harflar aslida harakatlanmaydi: nuqtalar shunchaki navbatma-navbat yonib-o‘chadi.',
    },
    ledwall: {
      about: [
        'Shahar ekrani kabi katta LED video devori har biri minglab mayda qizil, yashil va ko‘k LEDlar bilan to‘la ko‘plab panellardan iborat.',
        'Ochiq havodagi ekranlar quyoshda ko‘rinishi uchun juda yorqin bo‘lishi kerak, yorqinroq esa ko‘proq amper degani.',
        'Shuncha ko‘p LED bilan katta devor minglab vatt — bir vaqtda qaynayotgan bir nechta choynakdek quvvat sarflashi mumkin. Haqiqiylari tarmoq quvvatida ishlaydi, shuning uchun ularni faqat o‘qitilgan elektriklar o‘rnatadi.',
      ],
      like: 'Bu xuddi qurilish g‘ishtlaridan yasalgan ulkan televizorga o‘xshaydi: har bir g‘isht — panel, kattalashtirish uchun yana qo‘shasiz.',
      fact: 'Uzoqdan silliq rasm ko‘rasiz, lekin yaqindan har bir LEDni ko‘rish mumkin. Ko‘zingiz va miyangiz nuqtalarni birlashtiradi.',
    },
    powerSupply: {
      about: [
        'Quvvat manbai rozetkaga ulanadi va siz tanlagan kuchlanishni 0 dan 12 V gacha aniq beradi. Muhandislar batareya o‘rniga uni stolida saqlaydi.',
        'Unda tok cheklovi ham bor. Biror qism cheklovdan ko‘proq amper olmoqchi bo‘lsa, manba tokni shu darajada ushlaydi va CC chirog‘i yonadi. Bu LEDlarni kuyishdan saqlaydi!',
        'Uning kichik ekrani ikki raqamni ko‘rsatadi: u itarayotgan volt va chiqayotgan amper.',
      ],
      like: 'Bu xuddi ko‘paytirib-kamaytiriladigan, juda ko‘p suv otilib chiqishiga yo‘l qo‘ymaydigan xavfsizlik klapani bor suv jo‘mragiga o‘xshaydi.',
      fact: 'CV — “o‘zgarmas kuchlanish”, CC — “o‘zgarmas tok” degani. Haqiqiy quvvat manbalari xuddi shunday ular orasida o‘zi almashib turadi.',
    },
    potentiometer: {
      about: [
        'Potensiometr — uch oyoqli dastak. Ichida A dan B gacha qarshilik yo‘lagi bor, siljitgich (W) deb ataladigan kichik qo‘l esa burayotganingizda u bo‘ylab sirg‘aladi.',
        'A ni + ga, B ni − ga ulang. Shunda W oraliq kuchlanish beradi: bir tomonga burasangiz 0 V, boshqa tomonga to‘liq kuchlanish.',
        'Bu kuchlanish bo‘luvchi deyiladi. U plata kirishiga yoki servoga qanchalik uzoq borishni aytish uchun juda mos.',
      ],
      like: 'Bu xuddi bolalar maydonchasidagi sirpanchiqqa o‘xshaydi: qancha baland tursangiz, shuncha ko‘p itarishga ega bo‘lasiz.',
      fact: 'Radiodagi ovoz dastagi va o‘yin pultlaridagi joystiklar — potensiometrlar!',
    },
    relay: {
      about: [
        'Rele — elektromagnit bilan ishlaydigan kalit. G‘altagidan tok o‘tganda, g‘altak magnitga aylanib, metall richagni tortadi. Chiq! COM va NO orasidagi kalit yopiladi.',
        'G‘altakka taxminan 4 V (taxminan 55 mA) kerak, lekin kalit chiroqlar va dvigatellar uchun katta toklarni o‘tkaza oladi. Shunday qilib, kichik tok kattasini ulaydi.',
        'G‘altak va kalit hech qanday sim bilan ulanmagan. Ular hatto ikki xil batareyadan foydalanishi mumkin.',
      ],
      like: 'Bu xuddi kuchli do‘stingizdan og‘ir eshikni ochib berishni so‘rashga o‘xshaydi: siz faqat uning yelkasiga tegasiz.',
      fact: 'Eng birinchi kompyuterlar minglab chiqillaydigan relelardan yasalgan. Ular juda shovqinli edi!',
    },
    rgbLed: {
      about: [
        'RGB LED da bitta lampochka ichida uchta kichik LED bor: R — qizil, G — yashil, B — ko‘k. Ularning hammasi bitta − oyoqni bo‘lishadi.',
        'Har bir rangni o‘z rezistori orqali yoqing. Qizil va yashil sariq, qizil va ko‘k pushti, uchalasi esa oq rang hosil qiladi!',
        'Har bir kichik LED baribir faqat bir tomonga ishlaydi va xuddi oddiy LED kabi rezistor talab qiladi.',
      ],
      like: 'Bu xuddi bo‘yoq aralashtirishga o‘xshaydi, faqat yorug‘lik bilan: uchta rang deyarli istalgan rangni hosil qila oladi.',
      fact: 'Telefon yoki televizor ekranidagi har bir nuqta xuddi shunday mayda qizil, yashil va ko‘k chiroqlardan iborat.',
    },
    speaker: {
      about: [
        'Karnayda qog‘oz diffuzor, g‘altak va magnit bor. G‘altakdagi tok diffuzorni ichkariga-tashqariga itaradi, bu esa havoni tebratib, tovush hosil qiladi.',
        'Quvvat ko‘paysa, balandroq bo‘ladi. Uning kartasida past, o‘rta yoki baland notani tanlang.',
        'Uning qarshiligi atigi 8 Ω, shuning uchun ko‘p tok oladi. Ortiqcha quvvat uni qizdiradi, 9 V da esa buzilishi mumkin.',
      ],
      like: 'Bu xuddi o‘zi chaladigan nog‘oraga o‘xshaydi: diffuzor — nog‘ora terisi, elektr esa nog‘orachi.',
      fact: 'Karnay teskari ham ishlay oladi: unga baqirsangiz, kichik tok hosil qiladi. Mikrofon aynan shunday ishlaydi!',
    },
    vibration: {
      about: [
        'Tebranish dvigateli — bir tomoniga og‘ir yuk yopishtirilgan kichkina dvigatel. U aylanganda yuk aylana bo‘ylab tebranadi va butun dvigatel silkinadi.',
        'Unga taxminan 3 V kerak. Qaysi tomoni bilan ulasangiz ham bir xil tebranadi.',
        'Ortiqcha volt uni qattiq silkitadi va qizdiradi.',
      ],
      like: 'Bu xuddi kiyimlar bir tomonga to‘planganda pol bo‘ylab “raqs tushadigan” kir yuvish mashinasiga o‘xshaydi.',
      fact: 'Telefonlar, o‘yin pultlari va aqlli soatlarning hammasida qo‘lingizda titrash uchun shunday dvigatel bor.',
    },
    electromagnet: {
      about: [
        'Elektromagnit — temir bo‘lagiga o‘ralgan sim g‘altagi. Tok o‘tganda u magnitga aylanadi. Tokni o‘chirsangiz, magnit yo‘qoladi!',
        'Tok ko‘paysa, magnit kuchliroq bo‘ladi. Simlarini almashtirsangiz, uning shimoliy (N) va janubiy (S) uchlari ham almashadi.',
        'G‘altakning qarshiligi kichik, shuning uchun u ko‘p tok oladi va ortiqcha bersangiz, qiziydi.',
      ],
      like: 'Bu xuddi yoqib-o‘chiriladigan magnitga o‘xshaydi.',
      fact: 'Metallolom maydonlaridagi ulkan elektromagnitlar butun mashinalarni ko‘taradi, keyin quvvat o‘chirilganda tashlab yuboradi.',
    },
    regulator: {
      about: [
        'Kuchlanish rostlagichi — kirish kuchlanishi o‘zgarsa ham OUT pinini barqaror 5 V da ushlab turadigan mikrosxema.',
        'IN ni + ga (7 dan 12 V gacha), GND ni − ga ulang va 5 V ni OUT dan oling. Unga IN da chiqaradiganidan taxminan 2 V ko‘proq kerak.',
        'Ortiqcha voltlar issiqlikka aylanadi. Katta tokda u qiziydi, shuning uchun haqiqiylari ko‘pincha metall radiatorga o‘rnatiladi.',
      ],
      like: 'Bu xuddi daryodagi to‘g‘onga o‘xshaydi: qancha suv kelmasin, bir xil sokin miqdor oqib chiqadi.',
      fact: '7805 — eng ko‘p ishlatiladigan mikrosxemalardan biri. Nomidagi “05” 5 volt degani.',
    },
    notGate: {
      about: [
        'EMAS elementi — kirishini teskarisiga o‘zgartiradigan kichkina mikrosxema. A yoniq (1) bo‘lsa, Y o‘chiq (0). A o‘chiq bo‘lsa, Y yoniq.',
        'Mantiqiy mikrosxemalarga + va − da quvvat kerak. Kirish quvvat kuchlanishining yarmidan ko‘pi bo‘lganda yoniq hisoblanadi.',
        'Hech narsaga ulanmagan kirish o‘chiq hisoblanadi.',
      ],
      like: 'Bu xuddi doim teskarisini aytadigan do‘stga o‘xshaydi: siz “ha” desangiz, u “yo‘q” deydi.',
      fact: 'Kompyuterlar ichida shunday milliardlab kichik elementlar bor, har biri soniyasiga milliardlab marta almashadi.',
    },
    andGate: {
      about: [
        'VA elementi Y ni faqat A va B ikkalasi ham yoniq bo‘lganda yoqadi.',
        'Ikki o‘chirgichni + dan A va B ga ulang. Faqat ikkala o‘chirgich yoniq bo‘lgandagina Y dagi LED yonadi.',
        'Har bir mantiqiy mikrosxema kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi ikki qulfli eshikka o‘xshaydi: ochish uchun ikkala kalit kerak.',
      fact: 'Kir yuvish mashinasi VA dan foydalanadi: u faqat eshik yopiq VA siz startni bosganingizda ishga tushadi.',
    },
    orGate: {
      about: [
        'YOKI elementi A yoniq yoki B yoniq, yoxud ikkalasi yoniq bo‘lsa, Y ni yoqadi.',
        'Ikki tugmani + dan A va B ga ulang: istalganini bosish Y dagi LEDni yoqadi.',
        'Har bir mantiqiy mikrosxema kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi oldi va orqasida ikkita qo‘ng‘irog‘i bor uyga o‘xshaydi: istalgani qo‘ng‘iroqni chaladi.',
      fact: 'Avtomobil salonidagi chiroq YOKI dan foydalanadi: istalgan eshik ochiq bo‘lsa, yonadi.',
    },
    xorGate: {
      about: [
        'Istisnoli YOKI elementi A va B har xil bo‘lganda — biri yoniq, biri o‘chiq — Y ni yoqadi.',
        'Ikkalasi yoniq yoki ikkalasi o‘chiq bo‘lsa, Y o‘chiq qoladi.',
        'Har bir mantiqiy mikrosxema kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi zinapoyaning tepasi va pastidagi chiroq o‘chirgichlariga o‘xshaydi: chiroqni o‘zgartirish uchun istalganini bosing.',
      fact: 'Kompyuterlar sonlarni qo‘shish uchun istisnoli YOKI elementlaridan foydalanadi.',
    },
    timer555: {
      about: [
        '555 — o‘zi miltillaydigan mashhur mikrosxema. Uning OUT pini qayta-qayta yonib-o‘chadi.',
        'Unga quvvat bering: + va − da kamida 4,5 V. Keyin OUT ga rezistorli LED ulang va sekin, o‘rtacha yoki tez rejimni tanlang.',
        'Uning OUT pini 200 mA gacha bera oladi — buzzer yoki kichik chiroq uchun yetarli.',
      ],
      like: 'Bu xuddi hech kim aytmasa ham ritmni ushlab turadigan kichik nog‘orachiga o‘xshaydi.',
      fact: '555 birinchi marta 1971-yilda ishlab chiqarilgan va hozir ham ishlab chiqarilmoqda. Ulardan milliardlab dona yasalgan!',
    },
    oscilloscope: {
      about: [
        'Ossillograf kuchlanish rasmini chizadi. Kuchlanish oshganda chiziq ko‘tariladi, vaqt o‘tgan sari rasm siljib boradi.',
        '+ ni kuzatmoqchi bo‘lgan joyga, − ni batareyaning − iga ulang. U faqat tinglaydi, shuning uchun zanjiringizni o‘zgartirmaydi.',
        'Ekrandagi har bir katak — volt bo‘yicha bir qadam yuqoriga yoki pastga. Burchakdagi raqam necha volt ekanini aytadi.',
      ],
      like: 'Bu xuddi kasalxonadagi yurak monitoriga o‘xshaydi, faqat elektr uchun.',
      fact: 'Muhandislar ko‘zimiz uchun juda tez — soniyasiga millionlab marta o‘zgaradigan signallarni ko‘rish uchun ossillograflardan foydalanadi.',
    },
    zener: {
      about: [
        'Stabilitron (Zener diodi) — teskari ishlashni yoqtiradigan diod. Chiziqli uchi + ga qaratib ulansa, itarish 5,1 V ga yetguncha tokni to‘sadi.',
        '5,1 V dan yuqorida u voltni shu darajada ushlab turish uchun yetarlicha tok o‘tkazadi. Shunday qilib, rezistor va stabilitron 9 V yoki 12 V ni barqaror 5,1 V ga aylantiradi.',
        'Uning oldiga doim rezistor qo‘ying. Rezistorsiz juda ko‘p tok oqadi va u kuyib ketadi.',
      ],
      like: 'Bu xuddi vannadagi toshish teshigiga o‘xshaydi: suv hech qachon teshikdan baland ko‘tarila olmaydi.',
      fact: 'Zener diodlari ularning qanday ishlashini tushuntirgan olim Klarens Zener nomi bilan atalgan.',
    },
    pnp: {
      about: [
        'PNP tranzistor — NPN ning ko‘zgudagi aksi. Uning E (emitteri) + ga ulanadi, boshqariladigan qism esa C (kollektor) dan − ga ulanadi.',
        'U B (baza) dan rezistor orqali − tomon kichik tok oqib chiqqanda yonadi. Shunda E dan C ga katta tok oqadi.',
        'Shunday qilib, NPN qismning − tomonini, PNP esa + tomonini ulaydi.',
      ],
      like: 'Bu xuddi dastasini yuqoriga itarish o‘rniga pastga tortganda ochiladigan jo‘mrakka o‘xshaydi.',
      fact: 'Ko‘plab zanjirlar NPN va PNP ni juft qilib ishlatadi: biri itaradi, biri tortadi — xuddi arg‘imchoqdagi ikki bola kabi.',
    },
    mosfet: {
      about: [
        'MOSFET — tok bilan emas, volt bilan ishlaydigan kalit. G (zatvor) ga taxminan 4 V bering, shunda D (stok) dan S (istok) ga katta tok oqa oladi.',
        'Zatvor kichkina kondensatorga o‘xshaydi: u deyarli tok olmaydi, shuning uchun plata chiqishi u orqali katta dvigatelni ulay oladi.',
        'G da atigi 2–3 V bo‘lsa, u yarim ochiq bo‘ladi. Shunda u qiziydi, shuning uchun G ga yetarlicha volt bering.',
      ],
      like: 'Bu xuddi qisqichli bog‘ shlangiga o‘xshaydi: qisqichni ozgina bossangiz, suv oqadi; oxirigacha bossangiz, otilib chiqadi.',
      fact: 'Kompyuter mikrosxemasi ichida milliardlab kichkina MOSFETlar bor. Ular butun dunyoda eng ko‘p ishlab chiqariladigan narsa!',
    },
    optocoupler: {
      about: [
        'Optojuftlik — bitta qorong‘i mikrosxema ichiga kichik LED va yorug‘lik datchigi joylashtirilgan qism. LEDni yoqsangiz, datchik C dan E ga tok o‘tkazadi.',
        'Ikki tomon faqat yorug‘lik orqali bog‘langan, hech qachon sim bilan emas. Shunday qilib, bir zanjir ikkinchisini ular orasida hech qanday elektr yo‘lisiz ulay oladi.',
        'Uning LEDiga ham har qanday LED kabi rezistor kerak.',
      ],
      like: 'Bu xuddi ko‘chaning narigi tomonidagi do‘stingizga boshlash uchun fonar bilan ishora qilishga o‘xshaydi.',
      fact: 'Optojuftliklar quvvatlagichlar ichida odamlarni himoya qiladi: rozetkadagi yuqori kuchlanish siz ushlaydigan qismga hech qachon tegmaydi.',
    },
    laser: {
      about: [
        'Lazer moduli ingichka va to‘g‘ri qoladigan nur hosil qiladi, shuning uchun uzoqda aniq nuqta chizadi.',
        'Uning ichida o‘z rezistori bor, shuning uchun uni to‘g‘ridan-to‘g‘ri taxminan 5 V ga ulash mumkin.',
        'Lazer nuri juda kuchli. Uni hech qachon birovning ko‘ziga, hayvonlarga, mashinalarga yoki samolyotlarga qaratmang.',
      ],
      like: 'Bu xuddi keng purkash o‘rniga ingichka oqimga sozlangan shlang suviga o‘xshaydi.',
      fact: 'Olimlar Oygacha masofani bir necha santimetr aniqlikda o‘lchash uchun lazer nurini Oyda qoldirilgan ko‘zgulardan qaytaradi!',
    },
    irLed: {
      about: [
        'Infraqizil LED infraqizil nur beradi. Bu qizildan biroz narida joylashgan, ko‘zimiz ko‘rmaydigan rang.',
        'U oddiy LED kabi ishlaydi: + ni + ga va xavfsizlik uchun rezistor. U atigi 1,2 V da yona boshlaydi.',
        'Telefon kameralari infraqizil nurni ko‘radi, shuning uchun tugmani bossangiz, televizor pulti kamera orqali binafsha rangda ko‘rinadi.',
      ],
      like: 'Bu xuddi itlar uchun hushtakka o‘xshaydi: u haqiqatda bor, lekin biz sezishimiz uchun juda baland.',
      fact: 'Televizor pulti tugmalarini televizor o‘qiydigan tezkor infraqizil chaqnashlar kodi sifatida yuboradi.',
    },
    solenoid: {
      about: [
        'Solenoid — ichida erkin temir sterjeni bor sim g‘altagi. Tok o‘tganda g‘altak magnitga aylanib, sterjenni itaradi. Taq!',
        'Tok to‘xtaganda prujina sterjenni yana ichkariga tortadi.',
        'U ko‘p tok oladi, shuning uchun plata chiqishi uni yolg‘iz boshqara olmaydi. Uni MOSFET yoki tranzistor orqali ulang.',
      ],
      like: 'Bu xuddi qutidan sakrab chiqadigan o‘yinchoqqa o‘xshaydi: tugmani bossangiz, otilib chiqadi.',
      fact: 'Eshik qulflari, pinbol richaglari va kir yuvish mashinalaridagi klapanlarning hammasi solenoidlardan foydalanadi.',
    },
    pump: {
      about: [
        'Suv nasosida kurakli g‘ildirak — krilchatkani aylantiradigan kichik dvigatel bor. Aylanayotgan g‘ildirak suvni naycha orqali otib chiqaradi.',
        'Volt ko‘paysa, tezroq aylanadi va suv balandroq ko‘tariladi. Umuman suv ko‘tarishi uchun unga taxminan 1,5 V kerak.',
        'Bu turi suv ostida turadi. Uni uzoq vaqt quruq ishlatish zarar yetkazishi mumkin.',
      ],
      like: 'Bu xuddi choyni shunchalik tez aralashtirishga o‘xshaydiki, choy piyola devorlari bo‘ylab ko‘tariladi.',
      fact: 'Shunday nasoslar aqlli bog‘lardagi o‘simliklarni sug‘oradi va akvariumlarda pufakchalar hosil qiladi.',
    },
    bell: {
      about: [
        'Elektr qo‘ng‘irog‘ida kichik bolg‘achani metall gongga tortadigan elektromagnit bor. Ding!',
        'Bolg‘acha harakatlanganda o‘z zanjirini uzadi, shuning uchun magnit qo‘yib yuboradi va prujina bolg‘achani orqaga tortadi. Keyin hammasi soniyasiga ko‘p marta qaytadan boshlanadi.',
        'Shuning uchun bitta barqaror batareya uni tinimsiz jiringlata oladi.',
      ],
      like: 'Bu xuddi daraxtni cho‘qiyotgan qizilishtonga o‘xshaydi: cho‘q, orqaga, cho‘q, orqaga — energiyasi bor ekan.',
      fact: 'Maktab qo‘ng‘iroqlari va eski yong‘in signalizatsiyalari 150 yildan ortiq vaqt davomida xuddi shu aqlli usuldan foydalangan.',
    },
    barGraph: {
      about: [
        'Chiziqli indikator — qatordagi o‘nta kichik chiroq. Uning platasidagi mikrosxema IN dagi kuchlanishni o‘lchaydi va u oshgan sari ko‘proq chiziqni yoqadi.',
        'Hech qanday chiziq — IN − da degani. O‘nta chiziqning hammasi — IN + darajasida. Beshta chiziq — yarmida.',
        'Chiziqlar avval yashil, keyin sariq, so‘ng qizil bo‘ladi, shuning uchun qachon yuqorilashayotganini bir qarashda ko‘rasiz.',
      ],
      like: 'Bu xuddi mashinadagi yoqilg‘i ko‘rsatkichi yoki telefondagi batareya chiziqlariga o‘xshaydi.',
      fact: 'Musiqa pleyerlari ritm bilan sakraydigan chiziqli indikatorlardan foydalanadi. Ular VU-metrlar deyiladi.',
    },
    trafficLight: {
      about: [
        'Bu modulda qizil, sariq va yashil LED bor, har birining ichida o‘z rezistori allaqachon mavjud.',
        '− ni − ga, R, Y yoki G dan istalganini + ga ulasangiz, o‘sha rang yonadi. U plata chiqishlari uchun aynan mos.',
        'Platani ularni birin-ketin yoqishga dasturlang — haqiqiy svetoforga ega bo‘lasiz!',
      ],
      like: 'Bu xuddi ko‘cha chorrahasidagi chiroqlarning kichkina nusxasiga o‘xshaydi.',
      fact: 'Birinchi elektr svetofor 1914-yilda AQShning Klivlend shahrida o‘rnatilgan. Unda faqat qizil va yashil bor edi.',
    },
    fan: {
      about: [
        'Ventilyator — qiya kuraklari bor kichik dvigatel. Kuraklar aylanganda havoni haydaydi, bu narsalarni sovitadi.',
        'Bu ventilyator ichida kichik sxema bor, shuning uchun u faqat + ni + ga va − ni − ga ulaganda aylanadi.',
        'U 5 V uchun mo‘ljallangan. Kamroq volt uni sekinroq va jimroq qiladi.',
      ],
      like: 'Bu xuddi qog‘oz shamol tegirmoniga o‘xshaydi, faqat bu yerda shamol hosil qilish uchun kuraklarni dvigatel aylantiradi.',
      fact: 'Ko‘pchilik kompyuterlar va o‘yin pristavkalari ichida mikrosxemalar qizib ketmasligi uchun shunday ventilyator bor.',
    },
    nandGate: {
      about: [
        'VA-EMAS elementi — oxirida EMAS bor VA elementi. A va B ikkalasi yoniq bo‘lmasa, Y yoniq.',
        'Belgisi uchidagi kichik doira “teskarisi” degani.',
        'Har bir mantiqiy mikrosxema kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi eshik yopiq va katta chiroq yoniq bo‘lmaguncha yonib turadigan tungi chiroqqa o‘xshaydi.',
      fact: 'Yetarlicha VA-EMAS elementlari bilan istalgan boshqa elementni va hatto butun kompyuterni qurish mumkin!',
    },
    norGate: {
      about: [
        'YOKI-EMAS elementi — oxirida EMAS bor YOKI elementi. Y faqat A va B ikkalasi o‘chiq bo‘lganda yonadi.',
        'Hatto bitta kirish yonsa ham, Y o‘chadi.',
        'Har bir mantiqiy mikrosxema kabi unga + va − da quvvat kerak.',
      ],
      like: 'Bu xuddi hech kim gapirmayotgan va musiqa chalinmayotgandagina yonadigan “Jimlik” yozuviga o‘xshaydi.',
      fact: 'Apollon kosmonavtlarini Oyga olib borgan kompyuter deyarli butunlay YOKI-EMAS elementlaridan qurilgan.',
    },
    latch: {
      about: [
        'Trigger — kichkina xotira. S (o‘rnatish) dagi impuls Q ni yoqadi va qo‘yib yuborganingizdan keyin ham Q yoniq qoladi.',
        'R (tiklash) dagi impuls Q ni yana o‘chiradi. Ikkalasi o‘chiq bo‘lsa, u shunchaki eslab qoladi.',
        'Quvvatini olib qo‘ysangiz, xuddi kompyuter xotirasi kabi unutadi.',
      ],
      like: 'Bu xuddi chiroq o‘chirgichiga o‘xshaydi: bir marta bosasiz va u qoldirgan holatingizda turadi.',
      fact: 'Kompyuter xotirasida milliardlab kichkina triggerlar bor. Har biri bitta 1 yoki 0 ni eslab qoladi.',
    },
    counter: {
      about: [
        '4017 hisoblagichida bir qator chiqish bor va bir vaqtda faqat bittasi yoniq. CLK dagi har bir impuls “yoniq”ni keyingisiga o‘tkazadi: 0, 1, 2, 3, 4, keyin yana 0.',
        'Unga 555 miltillatgichidan impulslar bering — chiroqlari qator bo‘ylab bir-birini quvlaydi.',
        'RST dagi impuls uni 0 ga qaytaradi. Chiqishni RST ga ulasangiz, u faqat o‘sha songacha sanaydi.',
      ],
      like: 'Bu xuddi do‘stlar davrasida to‘pni uzatishga o‘xshaydi: har bir qarsakda to‘p bittaga suriladi.',
      fact: 'Do‘kon peshlavhalari va attraksionlardagi yuguruvchi chiroqlar ko‘pincha aynan shu mikrosxema bilan yasalgan.',
    },
    comparator: {
      about: [
        'Taqqoslagich IN+ va IN− dagi ikki kuchlanishga qaraydi. IN+ yuqoriroq bo‘lsa, OUT yonadi. IN+ pastroq bo‘lsa, OUT o‘chadi.',
        'IN+ ga datchik, IN− ga dastak qo‘ying. Dastak u almashadigan nuqtani belgilaydi.',
        'U faqat kirishlarini tinglaydi, shuning uchun kuzatayotgan zanjirlarini o‘zgartirmaydi.',
      ],
      like: 'Bu xuddi ikki o‘yinchidan qaysi biri balandroq ekanini aytadigan hakamga o‘xshaydi.',
      fact: 'Termostatlar xona siz belgilagandan sovuqroq bo‘lganda isitishni yoqish uchun taqqoslagichdan foydalanadi.',
    },
    hBridge: {
      about: [
        'Dvigatel drayveri kuchsiz plata chiqishiga kuchli dvigatelni oldinga va orqaga boshqarish imkonini beradi.',
        'Ichida to‘rtta kalit dvigatel atrofida H harfi shaklini hosil qiladi. IN1 yoniq: tok bir tomonga oqadi va dvigatel oldinga aylanadi. IN2 yoniq: tok teskari oqadi va dvigatel orqaga aylanadi.',
        'Dvigatel quvvatni plata pinlaridan emas, drayverning o‘z + va − idan oladi.',
      ],
      like: 'Bu xuddi poyezdni chapga yoki o‘ngga yuboradigan temir yo‘l strelkasiga o‘xshaydi, faqat tok uchun.',
      fact: 'Har bir robot mashina va o‘yinchoq dronda g‘ildiraklar yoki parraklarni aylantirib boshqarish uchun dvigatel drayverlari bor.',
    },
    multimeter: {
      about: [
        'Multimetr — bittada uchta o‘lchov asbobi. Volt uchun V ga, amper uchun A ga yoki om uchun Ω ga burang. Bu har bir usta sotib oladigan birinchi asbob.',
        'Volt uchun zondlarni qismning ikki tomoniga tekkizing. Amper uchun halqani uzing va tokni asbob orqali o‘tkazing. Om uchun quvvatni uzing va qismning ikki uchiga tekkizing.',
        'Ovoz rejimida ikki zondi ulanganda ovoz chiqaradi. Bu uzilgan simlarni topish uchun juda qulay!',
      ],
      like: 'Bu xuddi termometr, stetoskop va tarozi bir joyda bo‘lgan shifokor sumkasiga o‘xshaydi.',
      fact: 'Volt, amper va omni o‘lchay oladigan birinchi asbobni 1920-yilda pochta muhandisi ixtiro qilgan.',
    },
    logicProbe: {
      about: [
        'Mantiqiy zond mantiqiy zanjirdagi sim nima qilayotganini aytadi. Qizil chiroq — HIGH, yashil chiroq — LOW.',
        'PULSE chirog‘i sim o‘zgarganda, hatto siz ko‘ra olmaydigan darajada tez o‘zgarganda ham chaqnaydi.',
        'Uning + va − ini zanjiringiz quvvatiga qisting, keyin uchini tekshirmoqchi bo‘lgan simga tekkizing.',
      ],
      like: 'Bu xuddi stetoskop bilan yurak urishini tinglayotgan shifokorga o‘xshaydi.',
      fact: 'Kompyuterlar kichraymasidan oldin muhandislar xonadek katta mashinalardagi nosozliklarni qidirish uchun mantiqiy zondlardan foydalanishgan.',
    },
    ecu: {
      about: [
        'ECU (dvigatel boshqaruv bloki) — avtomobil dvigatelini boshqaradigan kompyuter. Zamonaviy avtomobilda ulardan o‘nlab bor: dvigatel, tormozlar, xavfsizlik yostiqlari va chiroqlar uchun.',
        'U AIN dagi datchikni, masalan dvigatel haroratini o‘qiydi va OUT1 dan OUT6 gacha ventilyator, nasos va chiroqlarni boshqaradi. OUT1, OUT2 va OUT3 narsalarni qisman tezlikda (PWM) ham ishlata oladi.',
        'Avtomobil 12 V da ishlaydi, lekin ECU datchiklariga 5V pinida barqaror 5 V beradi. Har bir chiqish ozgina tok beradi: LED bilan rezistor, ventilyator yoki dvigatel uchun esa tranzistor ishlating.',
      ],
      like: 'Bu xuddi avtomobil miyasiga o‘xshaydi: u datchiklari bilan sezadi va chiqishlari bilan harakatlantiradi, har soniyada ko‘p marta.',
      fact: 'Dvigatel ECU har soniyada minglab qarorlar qabul qila oladi, masalan har bir silindrda aynan qachon uchqun chiqarish kerakligi.',
    },
    plc: {
      about: [
        'PLC (dasturlanadigan mantiqiy kontroller) — zavodlardagi mashinalarni boshqaradigan chidamli kompyuter: lentalar, nasoslar, presslar va robotlar.',
        'U AI0 dagi datchikni o‘qiydi. Uning Q0 dan Q4 gacha rele chiqishlari shunchaki yonadi yoki o‘chadi, AQ0 esa oraliqdagi istalgan darajaga sozlanishi mumkin.',
        'Haqiqiy PLClar 24 V da ishlaydi va Structured Text kabi maxsus tillarda dasturlanadi. Bu PLC to‘plamingiz bilan xavfsiz bo‘lishi uchun 5 V ishlatadi, tafsilotlar paneli esa uning dasturini Structured Text da ko‘rsatadi.',
      ],
      like: 'Bu xuddi orkestr dirijyoriga o‘xshaydi: u zavoddagi har bir mashinaga qachon boshlash va qachon to‘xtashni aytadi.',
      fact: 'Birinchi PLC 1968-yilda avtomobil zavodi uchun yasalgan — har bir yangi avtomobil modeli uchun qayta ulashga haftalar ketadigan rele devorlarini almashtirish uchun.',
    },
    rtu: {
      about: [
        'RTU (masofaviy terminal qurilmasi) har qanday shahardan uzoqda, ko‘pincha cho‘lda joylashgan neft yoki gaz qudug‘ini kuzatadi va boshqaruv xonasiga xabar beradi.',
        'U AI1 dagi datchikni, masalan quduq bosimini o‘qiydi va DO1 dan DO4 gacha nasos, gudok va chiroqlarni boshqaradi. AO1 va AO2 ko‘rsatkichni radio yoki o‘lchagichga uzatish uchun istalgan darajaga sozlanishi mumkin.',
        'RTUlar issiq, chang va bo‘ronda yillab ishlash uchun qurilgan, ko‘pincha quyosh paneli va batareyadan quvvatlanadi. PLC kabi u ham Structured Text da dasturlanadi.',
      ],
      like: 'Bu xuddi uzoqdagi quduqda kechayu kunduz turib, biror narsa noto‘g‘ri bo‘lishi bilan boshqaruv xonasiga qo‘ng‘iroq qiladigan qo‘riqchiga o‘xshaydi.',
      fact: 'Katta neft konida yuzlab kilometrga yoyilgan minglab quduqlar bo‘lishi mumkin va RTUlar bir necha kishiga ularning hammasini bitta xonadan kuzatish imkonini beradi.',
    },
    gsm: {
      about: [
        'SMS moduli — mikrosxemadagi mobil telefon. Unda SIM karta uyasi va kichik prujinali antenna bor.',
        'Quvvat bergandan keyin unga mobil tarmoqni topish uchun bir necha soniya kerak. Keyin IN har safar YUQORI bo‘lganda, siz belgilagan telefon raqamiga bitta SMS yuboradi.',
        'Haqiqiy SMS moduliga taxminan 4 V va yuborayotganda 2 A gacha qisqa tok zarbalari kerak, shuning uchun unga kuchli quvvat manbai zarur. Tafsilotlar panelida o‘z xabaringiz va raqamingizni yozing.',
      ],
      like: 'Bu xuddi datchigingiz biror narsani topishi bilan telefoningizga xat olib yuguradigan kichik choparga o‘xshaydi.',
      fact: 'Fermalar, nasos stansiyalari va neft quduqlaridagi signalizatsiya tizimlari SMS modullaridan foydalanadi, chunki mobil tarmoq internet yo‘q joylarga ham yetib boradi.',
    },
    wifi: {
      about: [
        'Wi-Fi moduli xuddi telefon yoki noutbukingiz kabi Wi-Fi tarmog‘iga ulanadi.',
        'Onlayn bo‘lgach, u har soniyada IN dagi voltni bulutga yuboradi, shuning uchun ko‘rsatkichni dunyoning istalgan joyidan telefonda kuzatasiz.',
        'U 3 V dan 5 V gacha ishlaydi va bir necha o‘n milliamper sarflaydi. Tafsilotlar paneli u yuborgan narsalarning kichik grafigi bilan bulut panelini ko‘rsatadi.',
      ],
      like: 'Bu xuddi har soniyada loyihangizdan internetga xat olib boradigan pochtachiga o‘xshaydi.',
      fact: 'Aqlli uylar, ob-havo stansiyalari va zavod mashinalari shunday Wi-Fi modullaridan foydalanadi. Bu Buyumlar interneti deyiladi.',
    },
    bluetooth: {
      about: [
        'Bluetooth moduli yaqindagi telefon yoki planshet bilan simsiz gaplashadi.',
        'Avval u telefon bilan juftlashadi. Keyin soniyasiga ikki marta IN dagi voltni telefondagi ilovaga yuboradi.',
        'Bluetooth taxminan 10 metrga yetadi va juda kam quvvat sarflaydi, shuning uchun fitnes bilaguzuklari, quloqchinlar va o‘yinchoqlarda ishlatiladi.',
      ],
      like: 'Bu xuddi yoningizda turgan do‘stingizga pichirlashga o‘xshaydi: sekin, tez va maxfiy.',
      fact: 'Bluetooth Daniya qabilalarini birlashtirgan viking qiroli Harald Bluetooth (Ko‘k tish) nomi bilan atalgan — xuddi Bluetooth qurilmalarni birlashtirgani kabi.',
    },
    lora: {
      about: [
        'LoRa (long range — uzoq masofa) — kichik xabarlarni juda uzoqqa yuboradigan radio: shaharlarda bir necha kilometr, ochiq joyda esa 10 km dan ham ko‘proq.',
        'Har 2 soniyada u IN dagi voltni LoRa shlyuziga yuboradi, shlyuz esa uni internetga uzatadi.',
        'U bir vaqtda atigi bir necha bayt yuboradi, lekin shunchalik kam quvvat sarflaydiki, datchik bitta batareyada yillab ishlay oladi. Fermalar, shaharlar va neft konlari undan foydalanadi.',
      ],
      like: 'Bu xuddi chopar kaptarga o‘xshaydi: u faqat kichkina xat olib ketadi, lekin juda uzoqqa ucha oladi.',
      fact: 'LoRa xabarlari havo sharlarida baland suzib yurgan radiolardan yuzlab kilometr uzoqlikda qabul qilingan.',
    },
    gps: {
      about: [
        'GPS moduli tepamizda uchib yurgan sun’iy yo‘ldoshlarni tinglab, Yerda qayerda ekanini aniqlaydi.',
        'Joylashuvini hisoblash uchun u kamida to‘rtta sun’iy yo‘ldoshni eshitishi kerak. Bu biroz vaqt olishi mumkin, shuning uchun ochiq osmon ostida eng yaxshi ishlaydi.',
        'Joy aniqlangach, uning PPS pini har soniya boshida sekundning milliondan biri aniqligida impuls beradi. Platalar undan mukammal soat sifatida foydalana oladi.',
      ],
      like: 'Bu xuddi turli joylardan bir vaqtda chaqirayotgan bir nechta do‘stingizni tinglab, qayerda ekaningizni aniqlashga o‘xshaydi.',
      fact: 'Taxminan 30 ta GPS sun’iy yo‘ldoshi bor, ular tepamizda 20 000 km dan balandda va har birida juda aniq atom soatlari bor.',
    },
    canBus: {
      about: [
        'CAN (controller area network) — avtomobil ichidagi barcha kompyuterlarni birlashtiradigan tarmoq: dvigatel, tormozlar, xavfsizlik yostiqlari va asboblar paneli.',
        'Bu modul soniyasiga o‘n marta IN dagi voltni o‘z ID raqami bor xabardagi bitta bayt sifatida CAN shinaga uzatadi.',
        'Shinaga atigi ikki sim — CAN-H va CAN-L kerak, ular dvigatel shovqini xabarlarni buzmasligi uchun bir-biriga o‘ralgan.',
      ],
      like: 'Bu xuddi guruh chatiga o‘xshaydi: avtomobildagi har bir kompyuter har bir xabarni o‘qiy oladi va har biri o‘ziga mo‘ljallangan xabarlarni tanlab oladi.',
      fact: 'CAN 1980-yillarda avtomobillar uchun ixtiro qilingan, endi esa yuk mashinalari, traktorlar, kemalar, liftlar va hatto kasalxona uskunalarida ham ishlatiladi.',
    },
    rs485: {
      about: [
        'RS-485 ma’lumotni uzun kabel orqali, taxminan 1 km gacha, hatto dvigatellarga to‘la shovqinli zavodlarda ham yuboradi.',
        'Bu modul soniyasiga to‘rt marta IN dagi voltni boshqaruv xonasi o‘qishi uchun Modbus 40001-registriga yozadi. Modbus — ko‘plab zavod mashinalari gaplashadigan til.',
        'Bitta juft simni har biri o‘z manziliga ega 32 tagacha mashina bo‘lishishi mumkin, boshqaruv xonasi esa ulardan navbatma-navbat so‘raydi.',
      ],
      like: 'Bu xuddi zavod bo‘ylab tortilgan uzun ipli telefonga o‘xshaydi: boshqaruv xonasi har bir mashinani raqami bilan chaqiradi.',
      fact: 'Modbus 1979-yilda yaratilgan va hozir ham zavodlar, neft konlari va elektr stansiyalarida eng ko‘p ishlatiladigan tillardan biri.',
    },
    pressureSensor: {
      about: [
        'Bosim datchigi suyuqlik yoki gaz quvur, bak yoki quduq ichida qanchalik kuchli itarayotganini 0 dan 200 bar gacha o‘lchaydi.',
        'Unda bosimni ko‘z bilan o‘qish uchun shkala bor, S pini esa plata o‘qishi uchun bosim bilan birga oshadigan signal beradi.',
        'Bir bar — atrofimizdagi havoning itarishiga teng. Bog‘ shlangidagi suv taxminan 3 bar, neft qudug‘i esa 200 bar va undan ko‘proq itarishi mumkin.',
      ],
      like: 'Bu xuddi tinimsiz tekshirib, javobni kompyuterga doim aytib turadigan shina manometriga o‘xshaydi.',
      fact: 'Neft quduqlari kun bo‘yi bosim datchiklari bilan kuzatiladi, chunki bosimning keskin o‘zgarishi yer ostidagi muammoning birinchi belgisi bo‘lishi mumkin.',
    },
    beacon: {
      about: [
        'Ogohlantiruvchi mayoq — atrofida ko‘zgu aylanadigan chiroq, shuning uchun uning nuri butun aylana bo‘ylab yuguradi va har tomondan ko‘rinadi.',
        'Uning LEDlari va rezistori gumbaz ichida, shuning uchun uni to‘g‘ridan-to‘g‘ri plata chiqishiga yoki 5 V ga ulash mumkin: + ni + ga, − ni − ga.',
        'Rang odamlarga nima bo‘layotganini aytadi: sariq — sekin transport yoki ishlayotgan mashina, qizil — xavf, ko‘k — politsiya yoki qutqaruvchilar, yashil — hammasi joyida.',
      ],
      like: 'Bu xuddi mashina tomiga sig‘adigan qilib kichraytirilgan mayoqqa o‘xshaydi.',
      fact: 'Neft konlari va kimyo zavodlarida miltillovchi mayoq va gudok birgalikda ishchilarni nafas niqoblarini taqib, gaz sizishidan uzoqlashishga ogohlantiradi.',
    },
    atmega328: {
      about: [
        'ATmega328P — AVR mikrokontrolleri: xotirasi, taymerlari va analog kirishi bilan bitta mikrosxemadagi butun bir kichik kompyuter. Bu Arduino Uno ichidagi mikrosxema.',
        'AVR C da har bir pinni mikrosxema registrlari orqali sozlaysiz: DDRB pinni chiqish qiladi, PORTB uni yoqib-o‘chiradi, taymerning OCR registri esa PWM pin qanchalik yorqin ekanini belgilaydi.',
        'U 5 V da ishlaydi. Har bir pin xavfsiz holda ko‘pi bilan taxminan 20 mA beradi, shuning uchun LEDga doim rezistor kerak.',
      ],
      like: 'Bu xuddi mashinadan olingan dvigatelga o‘xshaydi: kuchi o‘sha, lekin endi har bir qismini ko‘rib, ushlab ko‘rasiz.',
      fact: 'Kir yuvish mashinalari, o‘yinchoqlar, pultlar va avtomobillar ichida milliardlab AVR mikrosxemalari yillab jimgina o‘z ishini qilmoqda.',
    },
    atmega32: {
      about: [
        'ATmega32 — 40 oyoqli va har birida sakkiztadan pin bo‘lgan A, B, C va D deb ataladigan to‘rtta portli kattaroq AVR mikrosxemasi. ATmega16 ning pinlari aynan bir xil.',
        'A port analog datchiklarni o‘qiy oladi, PB3, PD4 va PD5 pinlari esa mikrosxema taymerlari bilan PWM hosil qiladi. U AVR C da, masalan avr-gcc yoki CodeVisionAVR bilan dasturlanadi.',
        'U 5 V da ishlaydi va har qanday mikrosxema kabi har bir LED oldiga rezistor talab qiladi.',
      ],
      like: 'Bu xuddi to‘rtta yo‘lagi (portlari) bor katta maktab binosiga o‘xshaydi, har bir sinf eshigining (pinning) o‘z raqami bor.',
      fact: 'Ko‘p yillar davomida ATmega32 va ATmega16 ko‘plab mamlakatlardagi elektronika talabalari dasturlashni o‘rganadigan birinchi mikrokontrollerlar bo‘lib kelgan.',
    },
    attiny85: {
      about: [
        'ATtiny85 — atigi 8 oyoqli juda kichik AVR mikrosxemasi: ikkitasi quvvat, bittasi qayta yuklash uchun, beshtasidan esa foydalanish mumkin.',
        'Bu yerda PB3 datchikni o‘qiydi, PB0, PB1, PB2 va PB4 esa chiqishlarni boshqaradi. PB0, PB1 va PB4 PWM bilan chiroqlarni xiralashtirishi va dvigatellarni sekinlashtirishi mumkin.',
        'Shunchalik kichik bo‘lsa ham, unda taymer, analog kirish va butun choynak, ventilyator yoki o‘yinchoqni boshqarishga yetarli xotira bor.',
      ],
      like: 'Bu xuddi cho‘ntak pichog‘iga o‘xshaydi: kichkina, lekin kerakli barcha asboblari bor.',
      fact: 'Ba’zi ATtiny mikrosxemalari shunchalik kichik va arzonki, ochganda qo‘shiq chaladigan tabrik otkritkalariga o‘rnatiladi.',
    },
    stm32: {
      about: [
        'STM32 Blue Pill da 72 MHz da ishlaydigan ARM Cortex-M3 mikrosxemasi bor — Arduino Uno dan bir necha barobar tez.',
        'Uning pinlari 3,3 V ishlatadi, analog kirishi esa kuchlanishni 0 dan 4095 gacha (12 bit) son sifatida o‘qiydi — AVR dan to‘rt barobar aniqroq.',
        'Bu yerda u Arduino tilida (STM32duino) dasturlanadi, shuning uchun bir xil kod uslubi unda ham ishlaydi. 5 V ga chidamli deb belgilanmagan pinga hech qachon to‘g‘ridan-to‘g‘ri 5 V bermang.',
      ],
      like: 'Bu xuddi velosipedni mototsiklga almashtirishga o‘xshaydi: yo‘llar o‘sha, lekin ancha tezroq va uzatmalari ko‘proq.',
      fact: 'STM32 mikrosxemalari dronlar, 3D printerlar, aqlli soatlar va elektr samokatlar ichida bor.',
    },
    heater: {
      about: [
        'Isitish elementi — maxsus simdan (nixrom) yasalgan spiral bo‘lib, undan tok o‘tganda erimasdan juda qiziydi.',
        'U qancha ko‘p quvvat olsa, shuncha qiziydi: avval iliq, keyin to‘q qizil, so‘ng yorqin to‘q sariq rangda yonadi. Tosterlar, dazmollar, duxovkalar va choynaklar shunday isitadi.',
        'Unga katta tok kerak, plata chiqishi bera oladiganidan ancha ko‘p. Plata uni tranzistor yoki rele orqali ulaydi, termostat esa haddan tashqari qizib ketishidan saqlaydi.',
      ],
      like: 'Bu xuddi qo‘llarni ishqalab isitishga o‘xshaydi: elektr ingichka simdan qancha kuchli itarilsa, u shuncha qiziydi.',
      fact: 'Tosterdagi sim taxminan 600 °C da qizarib yonadi, lekin u nikel va xromdan yasalgani uchun yillab nonushtalardan keyin ham kuyib uzilmaydi.',
    },
  },
}
