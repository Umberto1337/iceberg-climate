/**
 * ============================================================
 *  КАТАЛОГ КОНДИЦИОНЕРОВ — БРЕНДЫ И ЦЕНЫ «ОТ»
 * ============================================================
 *
 *  Сейчас каталог показывает карточки производителей.
 *  У каждого бренда два типа сплит-систем:
 *    standard — обычные (On/Off);
 *    inverter — инверторные.
 *
 *  ВРЕМЕННЫЕ ЦЕНЫ: сейчас указаны ориентировочные цены «от».
 *  Меняйте числа в prices ниже — карточки пересчитаются сами.
 *  Обычные должны быть дешевле инверторных.
 *
 *  Как добавить конкретные модели с ценой в будущем:
 *  заполните массивы models.standard / models.inverter, например:
 *
 *    models: {
 *      standard: [
 *        { name: "Electrolux EACS-09HG2", price: 26900 }
 *      ],
 *      inverter: [
 *        { name: "Electrolux EACS/I-09HPR", price: 38900 }
 *      ]
 *    }
 *
 *  Если в models есть позиции, они появятся прямо в карточке бренда
 *  отдельными строками с ценой, а общая цена «от» станет минимальной.
 *  Поля моделей: name — название, price — цена числом в рублях.
 *
 *  Поля бренда:
 *    id          — уникальный латинский идентификатор
 *    name        — название производителя
 *    description — короткое описание под названием
 *    image       — путь к фото (1200×900, images/products/)
 *    imageAlt    — alt-текст фото
 *    popular     — порядок для сортировки «Сначала популярные»
 *    prices      — { standard: число, inverter: число }
 *    models      — { standard: [], inverter: [] }
 * ============================================================
 */
window.BRANDS = [
  {
    id: "electrolux",
    name: "Electrolux",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-1.jpg",
    imageAlt: "Кондиционеры Electrolux",
    popular: 100,
    prices: { standard: 24900, inverter: 34900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "shuft",
    name: "Shuft",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-2.jpg",
    imageAlt: "Кондиционеры Shuft",
    popular: 95,
    prices: { standard: 22900, inverter: 32900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "royal-termo",
    name: "Royal Termo",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-3.jpg",
    imageAlt: "Кондиционеры Royal Termo",
    popular: 90,
    prices: { standard: 25900, inverter: 36900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "ballu",
    name: "Ballu",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-4.jpg",
    imageAlt: "Кондиционеры Ballu",
    popular: 85,
    prices: { standard: 21900, inverter: 31900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "jax",
    name: "Jax",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-5.jpg",
    imageAlt: "Кондиционеры Jax",
    popular: 80,
    prices: { standard: 23900, inverter: 33900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "rovex",
    name: "Rovex",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-6.jpg",
    imageAlt: "Кондиционеры Rovex",
    popular: 75,
    prices: { standard: 22900, inverter: 34900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "haier",
    name: "Haier",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-7.jpg",
    imageAlt: "Кондиционеры Haier",
    popular: 70,
    prices: { standard: 27900, inverter: 39900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "samsung",
    name: "Samsung",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-8.jpg",
    imageAlt: "Кондиционеры Samsung",
    popular: 65,
    prices: { standard: 29900, inverter: 42900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "vickers",
    name: "Vickers",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-9.jpg",
    imageAlt: "Кондиционеры Vickers",
    popular: 60,
    prices: { standard: 23900, inverter: 35900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "chigo",
    name: "Chigo",
    description: "Сплит-системы для дома и офиса",
    image: "images/products/product-10.jpg",
    imageAlt: "Кондиционеры Chigo",
    popular: 55,
    prices: { standard: 20900, inverter: 30900 },
    models: { standard: [], inverter: [] }
  }
];
