/**
 * ============================================================
 *  КАТАЛОГ: рендер карточек брендов, фильтры, поиск, сортировка
 *  Данные брендов и цен — в js/products.js (window.BRANDS)
 * ============================================================
 */
(function () {
  'use strict';

  var grid = document.getElementById('product-grid');
  if (!grid) return;

  var brands = Array.isArray(window.BRANDS) ? window.BRANDS.slice() : [];
  var countEl = document.querySelector('[data-products-count]');
  var wordEl = document.querySelector('[data-products-word]');
  var emptyEl = document.getElementById('catalog-empty');
  var searchEl = document.getElementById('catalog-search');
  var sortEl = document.getElementById('catalog-sort');
  var resetBtn = document.querySelector('[data-reset-filters]');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var priceFormatter = new Intl.NumberFormat('ru-RU');

  var TYPE_LABELS = {
    standard: 'Обычные (On/Off)',
    inverter: 'Инверторные'
  };
  var TYPE_ORDER = ['standard', 'inverter'];

  var state = {
    filter: 'all',
    query: '',
    sort: 'popular'
  };

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/ё/g, 'е');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(value) {
    return priceFormatter.format(Number(value) || 0) + ' ₽';
  }

  function pluralizeBrands(number) {
    var mod10 = number % 10;
    var mod100 = number % 100;

    if (mod10 === 1 && mod100 !== 11) return 'бренд';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'бренда';
    return 'брендов';
  }

  function getModels(brand, type) {
    if (!brand.models || !Array.isArray(brand.models[type])) return [];

    return brand.models[type].filter(function (model) {
      return model &&
        typeof model.name === 'string' &&
        model.name.trim() &&
        Number(model.price) > 0;
    });
  }

  function getTypePrice(brand, type) {
    var models = getModels(brand, type);

    if (models.length) {
      return Math.min.apply(null, models.map(function (model) {
        return Number(model.price);
      }));
    }

    return Number(brand.prices && brand.prices[type]) || 0;
  }

  function getActiveTypes(brand) {
    if (state.filter === 'standard' || state.filter === 'inverter') {
      return getTypePrice(brand, state.filter) > 0 ? [state.filter] : [];
    }

    return TYPE_ORDER.filter(function (type) {
      return getTypePrice(brand, type) > 0;
    });
  }

  function getBrandPrice(brand) {
    var prices = getActiveTypes(brand).map(function (type) {
      return getTypePrice(brand, type);
    }).filter(function (price) {
      return price > 0;
    });

    return prices.length ? Math.min.apply(null, prices) : 0;
  }

  function getVisibleBrands() {
    var query = normalize(state.query).trim();

    var visible = brands.filter(function (brand) {
      if (!getActiveTypes(brand).length) return false;
      if (!query) return true;

      var modelNames = [];

      TYPE_ORDER.forEach(function (type) {
        getModels(brand, type).forEach(function (model) {
          modelNames.push(model.name);
        });
      });

      var haystack = normalize([
        brand.name,
        brand.description,
        modelNames.join(' ')
      ].join(' '));

      return haystack.indexOf(query) !== -1;
    });

    visible.sort(function (a, b) {
      if (state.sort === 'price-asc') return getBrandPrice(a) - getBrandPrice(b);
      if (state.sort === 'price-desc') return getBrandPrice(b) - getBrandPrice(a);
      return (Number(b.popular) || 0) - (Number(a.popular) || 0);
    });

    return visible;
  }

  function typeMarkup(brand, type) {
    var price = getTypePrice(brand, type);
    if (!price) return '';

    var models = getModels(brand, type);
    var modelsMarkup = '';

    if (models.length) {
      modelsMarkup = '<ul class="brand-card__models" aria-label="Модели: ' + escapeHtml(TYPE_LABELS[type]) + '">' +
        models.map(function (model) {
          return '<li><span>' + escapeHtml(model.name) + '</span>' +
            '<strong>от ' + formatPrice(model.price) + '</strong></li>';
        }).join('') +
      '</ul>';
    }

    return '' +
      '<div class="brand-card__type brand-card__type--' + type + '">' +
        '<div class="brand-card__type-head">' +
          '<span class="brand-card__type-label">' + escapeHtml(TYPE_LABELS[type]) + '</span>' +
          '<div class="price">' +
            '<span class="price__label">от</span>' +
            '<strong>' + formatPrice(price) + '</strong>' +
          '</div>' +
        '</div>' +
        modelsMarkup +
      '</div>';
  }

  function photoMarkup(brand, type) {
    var src = brand.images && brand.images[type];
    if (!src) return '';

    var isInverter = type === 'inverter';
    var alt = brand.name + (isInverter ? ' — инверторная сплит-система' : ' — обычная сплит-система');
    var label = isInverter ? 'Инверторные' : 'Обычные';

    return '' +
      '<div class="brand-card__photo brand-card__photo--' + type + '">' +
        '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '" width="800" height="800" loading="lazy" decoding="async">' +
        '<span class="brand-card__photo-label">' + label + '</span>' +
      '</div>';
  }

  function brandCardMarkup(brand) {
    var types = getActiveTypes(brand);
    var typesMarkup = types.map(function (type) {
      return typeMarkup(brand, type);
    }).join('');
    var photosMarkup = types.map(function (type) {
      return photoMarkup(brand, type);
    }).join('');

    var orderHref = 'index.html?brand=' + encodeURIComponent(brand.id);

    if (types.length === 1) {
      orderHref += '&type=' + encodeURIComponent(types[0]);
    }

    orderHref += '#contact';

    return '' +
      '<article class="product-card brand-card" data-brand-id="' + escapeHtml(brand.id) + '">' +
        '<div class="product-card__media brand-card__media' + (types.length === 1 ? ' brand-card__media--single' : '') + '">' +
          photosMarkup +
        '</div>' +
        '<div class="product-card__body">' +
          '<p class="product-card__brand">Производитель</p>' +
          '<h3 class="product-card__name">' + escapeHtml(brand.name) + '</h3>' +
          '<p class="product-card__desc">' + escapeHtml(brand.description) + '</p>' +
          '<div class="brand-card__types">' + typesMarkup + '</div>' +
          '<div class="product-card__footer">' +
            '<a class="btn btn--primary btn--sm" href="' + orderHref + '">Заказать' +
              '<svg aria-hidden="true"><use href="#i-arrow"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function updateChips() {
    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-filter') === state.filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function render() {
    var visible = getVisibleBrands();

    grid.innerHTML = visible.map(brandCardMarkup).join('');
    grid.hidden = visible.length === 0;

    if (countEl) countEl.textContent = String(visible.length);
    if (wordEl) wordEl.textContent = pluralizeBrands(visible.length);
    if (emptyEl) emptyEl.hidden = visible.length !== 0;

    updateChips();
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.filter = chip.getAttribute('data-filter') || 'all';
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener('input', function () {
      state.query = searchEl.value;
      render();
    });
  }

  if (sortEl) {
    sortEl.addEventListener('change', function () {
      state.sort = sortEl.value;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.filter = 'all';
      state.query = '';
      state.sort = 'popular';

      if (searchEl) searchEl.value = '';
      if (sortEl) sortEl.value = 'popular';

      render();
    });
  }

  // Если фото бренда ещё не добавлено — не показываем «битую» иконку
  grid.addEventListener('error', function (event) {
    var target = event.target;
    if (!target || target.tagName !== 'IMG') return;
    target.hidden = true;
    var media = target.closest('.product-card__media');
    if (media) media.classList.add('is-missing');
  }, true);

  render();
})();
