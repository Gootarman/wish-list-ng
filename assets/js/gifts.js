/* =====================================================================
   CONFIG — всё личное правится здесь.
   1. ownerName    — чей вишлист (в заголовке «Список чудес для …»)
   2. loveMessage  — сообщение под заголовком
   3. newYearDate  — дата, до которой считаем таймер
   4. categories   — категории (id → подпись на чипе)
   5. gifts        — подарки; link "" — кнопки нет
                     (можно вернуть фото: добавь поле img: "https://…"
                      и положи картинки рядом, чтобы ссылки не «протухли»)
   Цены и приоритеты на сайте не показываем; бюджет в голове: до 10 000 ₽ 🙌
   ===================================================================== */

const CONFIG = {
  ownerName: "Артёма",

  loveMessage:
    "Самый лучший подарок, который у меня уже есть, — это ты. " +
    "А остальное можно выбрать здесь 😉",

  newYearDate: "2027-01-01T00:00:00",

  categories: [
    { id: "tech",  label: "Техника" },
    { id: "style", label: "Стиль" },
    { id: "cozy",  label: "Уют и дом" },
    { id: "exp",   label: "Впечатления" },
    { id: "tasty", label: "Вкусное" },
  ],

  gifts: [
    {
      id: "watch-classic",
      emoji: "⌚",
      title: "Классические наручные часы",
      category: "style",
      why: "Классика на каждый день — выглядят дороже своей цены.",
      link: "https://www.ozon.ru/search/?text=Casio+MTP-1375L",
    },
    {
      id: "mi-band",
      emoji: "⌚",
      title: "Фитнес-браслет Mi Band",
      category: "tech",
      why: "Xiaomi Smart Band: шаги, пульс, сон и уведомления — а заряжается раз в две недели.",
      link: "https://www.dns-shop.ru/search/?q=Xiaomi%20Smart%20Band",
    },
    {
      id: "perfume",
      emoji: "🧴",
      title: "Зимний парфюм",
      category: "style",
      why: "Один «тот самый» аромат, чтобы ты узнавала меня из тысячи 🙂",
      link: "https://goldapple.ru/parfjumerija/muzhskie-aromaty",
    },
    {
      id: "wallet",
      emoji: "👛",
      title: "Портмоне",
      category: "style",
      why: "Компактное, чтобы карты, документы и ключи были в одном месте. Только не поясная сумка 😅",
      link: "https://www.ozon.ru/search/?text=%D0%BC%D1%83%D0%B6%D1%81%D0%BA%D0%BE%D0%B5%20%D0%BF%D0%BE%D1%80%D1%82%D0%BC%D0%BE%D0%BD%D0%B5",
    },
    {
      id: "poker-set",
      emoji: "🃏",
      title: "Набор для покера",
      category: "cozy",
      why: "Пятницы с друзьями и техасским холдемом — фишки, карты, всё дело.",
      link: "https://www.ozon.ru/search/?text=%D0%BD%D0%B0%D0%B1%D0%BE%D1%80%20%D0%B4%D0%BB%D1%8F%20%D0%BF%D0%BE%D0%BA%D0%B5%D1%80%D0%B0",
    },
    {
      id: "ssd",
      emoji: "💾",
      title: "Внешний SSD",
      category: "tech",
      why: "Быстрые бэкапы фото и проектов — всё важное всегда под рукой.",
      link: "https://www.dns-shop.ru/search/?q=%D0%BD%D0%B0%D0%BA%D0%BE%D0%BF%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%20SSD",
    },
    {
      id: "bathrobe",
      emoji: "🧖",
      title: "Вафельный халат, как в отелях",
      category: "cozy",
      why: "Выходить из душа и кутаться в такую же пушистость, как в хорошем отеле.",
      link: "https://www.ozon.ru/search/?text=%D1%85%D0%B0%D0%BB%D0%B0%D1%82%20%D0%B2%D0%B0%D1%84%D0%B5%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BC%D1%83%D0%B6%D1%81%D0%BA%D0%BE%D0%B9",
    },
    {
      id: "robo-vacuum",
      emoji: "🤖",
      title: "Робот-пылесос",
      category: "cozy",
      why: "Пусть пол убирается сам — а мы в это время гуляем или смотрим кино.",
      link: "https://www.dns-shop.ru/search/?q=%D1%80%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81",
    },
  ],
};
