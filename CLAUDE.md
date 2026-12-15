# Lochin Juraqulov — shaxsiy vizitka sayt

## Loyiha
- 1C bo'yicha biznes va moliyaviy analitik, tatbiq etuvchining bir sahifali sayti; o'quvchi — mijozlar (korxona rahbarlari, buxgalterlar).
- Bo'limlar: menyu (yopishgan; telefonda ≤760px hamburger) → Hero → Tajriba → Xizmatlar (5 ta alohida bo'lim) → Loyihalarim (3 karta, rasm o'rni bilan, hozircha shablon) → Mijozlar fikri (3 blok, shablon) → Savol-javob (4 ta, `<details>`) → Aloqa → footer.
- `[qavs]` ichidagi matnlar — foydalanuvchi o'zi to'ldiradigan joylar.
- Aloqa: telefon +998 99 831 24 96, Telegram @LochinbekJuraqulov. Rasm: `assets/Hero.jpg` (vertikal, yuz pastda; CSS'da `object-position: 50% 100%`).

## Uslub
- Taassurot: professional, axborot beruvchi, sodda. Matnlar o'zbek lotinida; 1C dastur nomlari ruscha (1С: УНФ 3.0 va h.k.).
- Hero va menyu: kulrang-yashil fon `--hero-bg #d9dad2`, qora matn `#161614`; shriftlar Oswald (katta harflar) + Instrument Serif (kursiv).
- Qolgan bo'limlar: ko'k aksent `--accent #1565e0`, fon `#f6f7f9`, tizim shrifti (foydalanuvchi hozircha shunday qoldirishni so'ragan).
- Yorug'/qorong'i mavzu bor (`data-theme` + localStorage); har bir yangi rang ikkala mavzu uchun `:root` o'zgaruvchisi sifatida yoziladi.
- Telefonda (375px) ekran yon tomonga surilmasligi shart.
- Jonlanish yengil va tez (≤0,5 s, ~16px siljish), kutubxonasiz (CSS + `IntersectionObserver`); `prefers-reduced-motion` yoqilganda o'chadi. Savol-javob — bittasi ochiq turadigan akkordeon (`<details name="faq">`).

## Texnik chegaralar
- Faqat oddiy HTML + CSS + JS: `index.html`, `style.css`, `script.js` (foydalanuvchi so'rovi bilan ajratilgan). Framework, kutubxona, build vositasi yo'q.
- `style.css` yoki `script.js` o'zgarsa, `index.html` dagi `?v=N` versiya belgisini oshir (GitHub Pages keshi 10 daqiqa, aks holda brauzer eski faylni ishlatadi).
- Tashqi manba faqat Google Fonts. Yangi fayl yoki kutubxona qo'shishdan oldin so'ra.
- Parol, kalit, token yoki shaxsiy ma'lumot fayllarga yozilmaydi.

## Joylashtirish
- Repo: https://github.com/Lochin96/mysite — ochiq (Public), shu fayl ham hammaga ko'rinadi.
- Sayt: https://lochin96.github.io/mysite/ — GitHub Pages, `main` tarmog'ining ildiz papkasidan.
- `main`ga push = internetdagi sayt ~1 daqiqada yangilanadi. Shuning uchun commit va push faqat foydalanuvchi so'raganda yoki rozilik berganda.
- Commitlar yashirin email bilan: loyihaning git sozlamasida `user.email` = GitHub noreply manzili. Shaxsiy emailni commitga qo'yma.
- `.gitignore`: `.env`, `.claude/` va keraksiz fayllar repoga kirmaydi.
- Belgilar: `assets/favicon.svg` (LJ), `assets/apple-touch-icon.png` (180×180). Havola kartasi: `assets/og-image.jpg` (1200×630) va `<head>`dagi `og:` teglar. Sayt manzili o'zgarsa `og:url` va `og:image` (to'liq manzil) yangilanadi; hero matni o'zgarsa og-image qayta chiziladi.

## Ish qoidalari
- Qurishdan oldin qisqa reja ko'rsat; katta o'zgarishni kichik qadamlarga bo'l.
- Faqat so'ralgan narsani o'zgartir; "boshqa hech narsaga tegma" desa — tegma.
- Ma'lumot to'qima: loyihalar, raqamlar, mijozlar faqat foydalanuvchidan olinadi.
- Har o'zgarishdan keyin brauzerda kompyuter va telefon o'lchamida tekshir (`.claude/launch.json` dagi "site" serveri; file:// da script.js ishlamaydi).
- Javoblar o'zbek tilida, qisqa: nima o'zgardi va nima tekshirildi.
- Bo'limlar, qoidalar yoki ish tartibi o'zgarsa, shu faylni o'sha o'zgarish bilan birga yangila. Bir martalik voqealarni va koddan ko'rinib turgan narsalarni yozma; fayl qisqa qolsin.
