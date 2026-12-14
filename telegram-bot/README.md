# Circuit Lab Telegram boti

Bot ilovaning bo‘limlarini Telegram ichida **Mini App** sifatida ochadi:

- elektr zanjiri taxtasi;
- tayyor loyihalar;
- fizika olimlari;
- dron o‘yini.

Bundan tashqari, bot o‘zi ham javob beradi: tasodifiy fizika qonunini formulasi va misoli bilan yuboradi, olimlar ro‘yxatini chiqaradi.

## Buyruqlar

| Buyruq | Nima qiladi |
| --- | --- |
| `/start` | Bosh menyu, to‘rtta bo‘lim tugmasi bilan |
| `/taxta` | Elektr zanjiri taxtasi |
| `/loyihalar` | Tayyor loyihalar |
| `/fizika` | Fizika olimlari va qonunlari |
| `/dron` | Dron uchirish o‘yini |
| `/qonun` | Tasodifiy fizika qonuni, formula va misol bilan |
| `/olimlar` | Barcha olimlar ro‘yxati |
| `/yordam` | Yordam |

Xabar yozish maydoni yonidagi **Ochish** tugmasi ilovani darhol ochadi.

## Botni ishga tushirish: bitta buyruq

Ilova internetda turibdi: https://amirjonmirsadiyev-dot.github.io/ElectroLab/ (har `git push`dan keyin o‘zi yangilanadi).
`telegram-bot/.env` da `BOT_TOKEN` yozilgan bo‘lsa, terminalda quyidagini yozing:

```sh
npm run telegram
```

Bot shu manzilni ochadi. **Hammasi ishlayapti** degan yozuv chiqqach, Telegram’da botni ochsangiz bo‘ladi. To‘xtatish uchun shu terminalda `Ctrl+C` bosing. Bot to‘xtasa ham sayt ishlayveradi, faqat botning javoblari to‘xtaydi.

### Kompyuterdagi versiyani sinash

Push qilinmagan o‘zgarishlarni Telegram’da ko‘rish uchun:

```sh
npm run telegram:local
```

Bu ilovani yig‘adi, `http://127.0.0.1:5173` da ochadi, Cloudflare orqali vaqtinchalik https manzil oladi, uni `.env` ga yozadi va botni yoqadi. Manzil har safar yangi bo‘ladi. Keyin oddiy `npm run telegram` yana internetdagi saytga qaytaradi.

## Doimiy ishga tushirish

1. **Bot yarating.** Telegramda [@BotFather](https://t.me/BotFather) ga `/newbot` deb yozing. Nom bering va u yuborgan tokenni oling.

2. **Ilovani internetga joylang.** Telegram Mini App faqat `https://` manzilda ochiladi. Ilovani yig‘ing:

   ```sh
   npm run build
   ```

   Hosil bo‘lgan `dist/` papkani istalgan statik hostingga joylang: GitHub Pages, Netlify, Vercel yoki Cloudflare Pages.

3. **Sozlamalarni yozing.** `.env.example` faylidan nusxa olib, `.env` deb nomlang va ikkala qatorni to‘ldiring:

   ```sh
   BOT_TOKEN=123456789:AA...
   WEBAPP_URL=https://sizning-saytingiz.example/
   ```

4. **Botni ishga tushiring.** Node.js 22.18 yoki undan yangi versiyasi kerak, qo‘shimcha paket shart emas:

   ```sh
   node telegram-bot/bot.mjs
   ```

Bot Telegramdan yangi xabarlarni o‘zi so‘rab turadi (long polling), shuning uchun alohida server manzili yoki webhook kerak emas. U kompyuteringizda yoki istalgan VPS’da ishlayveradi.

> `.env` faylini hech qachon GitHub’ga yuklamang: token botni to‘liq boshqarish huquqini beradi.

## Qanday ishlaydi

- Har bir tugma `WEBAPP_URL?tg=1&page=drone` kabi manzilni ochadi.
- Ilova [src/telegram.ts](../src/telegram.ts) da Telegram skriptini yuklaydi va oynani to‘liq ekranga yoyadi.
- Dron o‘yinida pastga surish oynani yopib qo‘ymasligi uchun shu imo-ishora o‘chiriladi. Keyin kerakli bo‘lim ochiladi.
- Fizika qonunlari botga ilovaning o‘zidan keladi: [src/sections/physics/laws.ts](../src/sections/physics/laws.ts). Ilovada qonun qo‘shilsa, bot ham uni darhol biladi.
