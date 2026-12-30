// ===== НАСТРОЙКИ: впишите свои данные =====
const SHOP = {
  name: "Gül Butik",
  whatsapp: "992000038042",   // номер с кодом страны, только цифры
  telegram: "+992000038042",  // номер с + или имя пользователя без @
  currency: "сомони",
  discount: 20                // число в баннере; price уже цена со скидкой, 0 = убрать баннер
};

// ===== ТОВАРЫ =====
// Новый товар: скопируйте строку от { до }, и измените.
// Цена: просто поменяйте число в price.
// Фото: загрузите файл рядом с сайтом и впишите имя, например photo: "rose.jpg"
const PRODUCTS = [
  { name: "Bleu de Chanel",   price: 550, brand: "Chanel",        for: "Мужское", about: "Eau de Parfum",    photo: "bleu.jpg" },
  { name: "Météore",          price: 500, brand: "Louis Vuitton", for: "Мужское", about: "Свежий аромат",    photo: "meteore.jpg", bg: "#000" },
  { name: "L’Immensité",      price: 500, brand: "Louis Vuitton", for: "Мужское", about: "Пряный и свежий",  photo: "immensite.png" },
  { name: "Imagination",      price: 500, brand: "Louis Vuitton", for: "Мужское", about: "100 мл",           photo: "imagination.jpg" },
];
