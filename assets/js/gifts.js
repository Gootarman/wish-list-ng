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
      id: "airpods-4-anc",
      emoji: "🎧",
      title: "Наушники AirPods 4 (ANC)",
      category: "tech",
      why: "Беспроводные наушники с активным шумоподавлением — музыка, подкасты и тишина в дороге.",
      link: "https://www.ozon.ru/product/apple-naushniki-besprovodnye-s-mikrofonom-apple-airpods-4-anc-bluetooth-usb-type-c-belyy-1706475120/?at=1tit1TOOZzSQHGv6LzXoQhGZ4GexQlnm&sh=ARLPemFbig",
    },
  ],
};
