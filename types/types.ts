export interface MainLayoutProps {
  children: React.ReactNode;
}

export const problems = [
  {
    id: 1,
    name: "Obodonlashtirish",
    image: "obodon.png",
    reason_image: "bodon2.png",
    reasons: [
      "Egasiz daydi hayvonlarni olib ketish",
      "Hokimiyat bilan bog'liq masala",
      "Markaziy ko'chalardagi yashil maydonlarni sug'orish",
      "Asosiy ko'chalardagi daraxtlarni butash",
      "Markazlarni obodonlashtirish va ko'kalamzorlashtirish",
      "Urnalarning yomon saqlanishi",
      "Yo'l usti va osti piyodalar o'tish joylariga sifatsiz xizmat ko'rsatish",
      "Shahar kanallari va havzalarining ifloslanishi",
      "Aholi xonadonlarini sug'orish",
    ],
  },
  {
    id: 2,
    name: "Huquqbuzarlik",
    image: "huquq.png",
    reason_image: "huquq2.png",
    reasons: [
      "Korrupsiya holatlari",
      "Qurilish-montaj ishlari loyiha hujjatlariga mosligini o'rganish",
      "Jismoniy shaxslar tomonidan ichimlik suvidan noqonuniy foydalanish",
      "Qurilish maydonini o'rab qo'yilmaganligi, lozim darajada saqlanmaganligi",
    ],
  },
  {
    id: 3,
    name: "Jamoat transporti",
    image: "transport.png",
    reason_image: "trans2.png",
    reasons: [
      "Avtobuslarda o'rindiqlar mavjudligi hamda talabga javob berishi",
      "Haydovchi va yoki konduktor tomonidan muomala madaniyatiga amal qilmasligi",
      "Haydovchining belgilangan bekatlarda to'xtamasligi",
      "Haydovchilar avtobus salonida chekishi",
      "Haydovchilar avtobus boshqaruvida qo'l telefonidan foydalanishi",
      "Oraliq bekatlarda uzoq vaqt davomida turish",
      "Xavfli boshqaruv (tezlik rejimiga rioya qilmaslik)",
      "Jadval yo'nalishga rioya qilmaslik",
      "Qoniqarsiz texnik/sanitariya holati",
      "Haydovchilar oraliq intervallariga rioya etmasligi",
      "7 yoshga to'lmagan bolalardan pul talab qilishi",
      "Farg'ona shahridagi avtobuslarda kartadan to'lov qilish tizimi ishlamayotganligi",
      "Elektron axborot tablosida yo'nalishlar haqida ma'lumot yo'qligi, noto'g'riligi",
      "Pandus yo'qligi",
      "Avtobusdan tushishda haydovchiga xabar berish tugmasi yo'qligi",
    ],
  },
  { name: "Yo'l", image: "yol.png" },
  { name: "Kommunal", image: "komunal.png" },
  { name: "Sanitariya", image: "sanitariya.png" },
  { name: "Shirkat", image: "shirkat.png" },
  { name: "Ekologiya", image: "eco.png" },
  { name: "Favqulotda holatlar", image: "favqulot.png" },
];

export const overtures = [
  { id: 1, name: "Fan", image: "/fan.png" },
  { id: 2, name: "Texnika", image: "/texnika.png" },
  { id: 3, name: "Ta'lim", image: "/talim.png" },
  { id: 4, name: "Huquq", image: "/huquq3.png" },
  { id: 5, name: "Tarbiya", image: "/tarbiya.png" },
  { id: 6, name: "Madaniyat va san'at", image: "/madaniyat.png" },
  { id: 7, name: "Xayriya", image: "/xayriya.png" },
  { id: 8, name: "Sog'liqni saqlash va tibbiyot", image: "/sogliq.png" },
  { id: 9, name: "Sport", image: "/sport.png" },
  { id: 10, name: "Ekologiya", image: "/eco2.png" },
  { id: 11, name: "Oila", image: "/oila.png" },
  { id: 12, name: "Boshqa", image: "/boshqa.png" },
];
