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
 *    images      — { standard: путь к фото обычной, inverter: путь к фото инверторной }
 *                  размер 800×800, папка images/products/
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
    images: {
      standard: "images/products/electrolux-standard.jpg",
      inverter: "images/products/electrolux-inverter.jpg"
    },
    popular: 100,
    prices: { standard: 24900, inverter: 34900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "shuft",
    name: "Shuft",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/shuft-standard.jpg",
      inverter: "images/products/shuft-inverter.jpg"
    },
    popular: 95,
    prices: { standard: 22900, inverter: 32900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "royal-termo",
    name: "Royal Termo",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/royal-termo-standard.jpg",
      inverter: "images/products/royal-termo-inverter.jpg"
    },
    popular: 90,
    prices: { standard: 25900, inverter: 36900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "ballu",
    name: "Ballu",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/ballu-standard.jpg",
      inverter: "images/products/ballu-inverter.jpg"
    },
    popular: 85,
    prices: { standard: 21900, inverter: 31900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "jax",
    name: "Jax",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/jax-standard.jpg",
      inverter: "images/products/jax-inverter.jpg"
    },
    popular: 80,
    prices: { standard: 23900, inverter: 33900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "rovex",
    name: "Rovex",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/rovex-standard.jpg",
      inverter: "images/products/rovex-inverter.jpg"
    },
    popular: 75,
    prices: { standard: 22900, inverter: 34900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "haier",
    name: "Haier",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/haier-standard.jpg",
      inverter: "images/products/haier-inverter.jpg"
    },
    popular: 70,
    prices: { standard: 27900, inverter: 39900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "samsung",
    name: "Samsung",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/samsung-standard.jpg",
      inverter: "images/products/samsung-inverter.jpg"
    },
    popular: 65,
    prices: { standard: 29900, inverter: 42900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "vickers",
    name: "Vickers",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/vickers-standard.jpg",
      inverter: "images/products/vickers-inverter.jpg"
    },
    popular: 60,
    prices: { standard: 23900, inverter: 35900 },
    models: { standard: [], inverter: [] }
  },
  {
    id: "chigo",
    name: "Chigo",
    description: "Сплит-системы для дома и офиса",
    images: {
      standard: "images/products/chigo-standard.jpg",
      inverter: "images/products/chigo-inverter.jpg"
    },
    popular: 55,
    prices: { standard: 20900, inverter: 30900 },
    models: { standard: [], inverter: [] }
  }
];
