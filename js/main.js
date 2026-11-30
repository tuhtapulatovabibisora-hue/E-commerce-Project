(() => {
  const products = [
    { id: "blini", name: "Г/Ц Блинчики с мясом вес, Россия", description: "С картой", price: 44.5, regularPrice: 50.5, category: "готовые", emoji: "🥞", image: "images/img%20(4).png", imageHasBadges: true, rating: 2, sale: true },
    { id: "milk", name: "Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное", description: "С картой", price: 69.99, regularPrice: 140.5, category: "молочные", emoji: "🥛", image: "images/img%20(17).png", imageHasBadges: true, rating: 3, sale: true, categoryOrder: 2, filterTypes: ["Молоко"] },
    { id: "salami", name: "Колбаса сырокопчёная МЯСНАЯ ИСТОРИЯ Сальчичон и Тосканская", description: "С картой", price: 44.5, regularPrice: 50.5, category: "мясные", emoji: "🥩", image: "images/img%20(6).png", rating: 5, sale: true },
    { id: "sausages", name: "Сосиски варёные МЯСНАЯ ИСТОРИЯ Молочные и с сыром", description: "С картой", price: 44.5, regularPrice: 50.5, category: "мясные", emoji: "🌭", image: "images/img%20(7).png", rating: 4, sale: true, featured: true },
    { id: "new-salami-stick", name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»", description: "Новинка", price: 599.99, category: "мясные", emoji: "🥩", image: "images/img%20(8).png", imageHasHeart: true, rating: 2, newArrival: true },
    { id: "new-salami-pack", name: "Колбаса сырокопчёная МЯСНАЯ ИСТОРИЯ Сальчичон и Тосканская", description: "Новинка", price: 44.5, category: "мясные", emoji: "🥩", image: "images/img%20(9).png", imageHasHeart: true, rating: 5, newArrival: true, featured: true },
    { id: "new-sausage-pack", name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»", description: "Новинка", price: 159.99, category: "мясные", emoji: "🌭", image: "images/img%20(10).png", rating: 2, newArrival: true },
    { id: "new-milk", name: "Сыр с голубой плесенью Dorblu", description: "Нежный сливочный вкус", price: 139.99, category: "молочные", emoji: "🧀", image: "images/img%20(16).png", imageHasHeart: true, rating: 1, newArrival: true, categoryOrder: 1 },
    { id: "previous-salami-slices", name: "Ветчина Питерская", description: "Мясной деликатес, нарезка", price: 77.99, category: "мясные", emoji: "🥩", image: "images/img%20(12).png", imageHasHeart: true, rating: 2, previouslyBought: true },
    { id: "previous-sausage", name: "Сосиски варёные «Молочные с сыром»", description: "Сочные сосиски, 350 г", price: 159.99, category: "мясные", emoji: "🌭", image: "images/img%20(13).png", rating: 2, previouslyBought: true },
    { id: "previous-salami-stick", name: "Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»", description: "Покупали раньше", price: 599.99, category: "мясные", emoji: "🥩", image: "images/img%20(14).png", imageHasHeart: true, rating: 2, previouslyBought: true },
    { id: "previous-milk", name: "Масло ПРОСТОКВАШИНО сливочное в/с 82% фольга без змж, Россия, 180 г", description: "Сливочное масло, 180 г", price: 108.99, regularPrice: 192.69, discountLabel: "-50%", category: "молочные", emoji: "🧈", image: "images/img%20(19).png", imageHasHeart: true, rating: 2, reviewCount: 3, sku: "371431", brand: "ПРОСТОКВАШИНО", country: "Россия", packageSize: "180 г", previouslyBought: true, categoryOrder: 4 },
    { id: "bread", name: "Хлеб пшеничный", description: "Свежая выпечка, 400 г", price: 54, category: "хлеб", emoji: "🍞", tint: "#fff0d9" },
    { id: "apple", name: "Яблоки сезонные", description: "Сочные и хрустящие, 1 кг", price: 129, category: "овощи", emoji: "🍎", tint: "#f8e6dd" },
    { id: "cheese", name: "Йогурт FRUTTIS клубника, 5%", description: "Йогурт с наполнителем, 110 г", price: 29.99, category: "молочные", emoji: "🥛", image: "images/img%20(20).png", imageHasHeart: true, rating: 2, tint: "#fbf0ce", categoryOrder: 5 },
    { id: "condensed-milk", name: "Молоко сгущённое РОГАЧЁВ с сахаром", description: "С картой", price: 77.99, regularPrice: 168.5, category: "молочные", emoji: "🥫", image: "images/img%20(18).png", imageHasBadges: true, rating: 3, sale: true, categoryOrder: 3, filterTypes: ["Молоко"] },
    { id: "yogurt-multifruit", name: "Йогурт FRUTTIS мультифрукт, 5%", description: "Йогурт с наполнителем, 110 г", price: 29.99, category: "молочные", emoji: "🥛", image: "images/img%20(21).png", imageHasHeart: true, rating: 2, tint: "#fbf0ce", categoryOrder: 6 },
    { id: "juice", name: "Сок яблочный", description: "Без добавления сахара, 1 л", price: 119, category: "напитки", emoji: "🧃", tint: "#f6ead1" },
    { id: "pasta", name: "Макароны из твёрдых сортов", description: "Паста, 450 г", price: 74, category: "бакалея", emoji: "🍝", tint: "#f8ead8" },
    { id: "tomato", name: "Помидоры спелые", description: "Ароматные, 1 кг", price: 159, category: "овощи", emoji: "🍅", tint: "#f9e1d9" },
    { id: "croissant", name: "Круассан сливочный", description: "Слоёная выпечка, 2 шт.", price: 99, category: "хлеб", emoji: "🥐", tint: "#fff0d8" }
  ];

  const storageKeys = { favorites: "severyanochka-favorites", cart: "severyanochka-cart" };
  const readList = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.error(`Не удалось прочитать данные (${key}):`, error);
      return [];
    }
  };
  const writeList = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Не удалось сохранить данные (${key}):`, error);
      showToast("Не удалось сохранить изменения. Проверьте настройки браузера.");
    }
  };

  let favorites = readList(storageKeys.favorites).filter((id) => products.some((product) => product.id === id));
  let cart = readList(storageKeys.cart).filter((item) => item && products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  let selectedCartIds = new Set(cart.map((item) => item.id));
  let useBonuses = true;
  const page = document.body.dataset.page;
  const listElement = document.querySelector("[data-product-list]");
  const saleListElement = document.querySelector("[data-sale-list]");
  const newListElement = document.querySelector("[data-new-list]");
  const previousListElement = document.querySelector("[data-previous-list]");
  const detailElement = document.querySelector("[data-product-detail]");
  const emptyMessage = document.querySelector("[data-search-empty]");
  const paginationElement = document.querySelector("[data-pagination]");
  const showMoreFavoritesButton = document.querySelector("[data-show-more-favorites]");
  let favoritesVisibleCount = 6;
  const toast = document.querySelector(".toast");
  let toastTimer;
  const categoryNames = {
    овощи: "Овощи и фрукты",
    молочные: "Молочные продукты",
    хлеб: "Хлеб и выпечка",
    напитки: "Напитки",
    бакалея: "Бакалея",
    готовые: "Готовые блюда",
    мясные: "Мясные продукты"
  };
  const categoryPageNames = { молочные: "Молоко, сыр, яйцо" };
  const priceMinInput = document.querySelector("[data-price-min]");
  const priceMaxInput = document.querySelector("[data-price-max]");
  const priceRangeMin = document.querySelector("[data-price-range-min]");
  const priceRangeMax = document.querySelector("[data-price-range-max]");
  const priceSlider = document.querySelector(".price-slider");
  const activeFiltersElement = document.querySelector("[data-active-filters]");
  const filterChipsElement = document.querySelector("[data-filter-chips]");
  const productTypeFilters = Array.from(document.querySelectorAll("[data-product-type-filter]"));
  const inStockFilter = document.querySelector("[data-in-stock-filter]");
  const priceFilterDefaults = { min: Number(priceMinInput && priceMinInput.min) || 1, max: Number(priceMaxInput && priceMaxInput.max) || 5000 };
  let appliedCategoryFilters = {
    min: priceFilterDefaults.min,
    max: priceFilterDefaults.max,
    types: [],
    inStock: Boolean(inStockFilter && inStockFilter.checked)
  };
  const formatPrice = (price) => `${price.toLocaleString("ru-RU", {
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2
  })} ₽`;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function saveState() {
    writeList(storageKeys.favorites, favorites);
    writeList(storageKeys.cart, cart);
    updateCounts();
  }

  function updateCounts() {
    document.querySelectorAll("[data-favorite-count]").forEach((element) => {
      element.textContent = String(favorites.length);
      element.hidden = favorites.length === 0;
    });
    const quantity = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll("[data-cart-count]").forEach((element) => {
      element.textContent = String(quantity);
      element.hidden = quantity === 0;
    });
  }

  function productCard(product) {
    const isFavorite = favorites.includes(product.id);
    if (product.newArrival || product.previouslyBought) {
      const emptyStars = "☆".repeat(5 - product.rating);
      const imageHeart = product.imageHasHeart ? " image-heart" : "";
      const cardClass = product.previouslyBought ? "previous-product-card" : "new-product-card";
      return `<article class="product-card ${cardClass}">
        <div class="new-product-image">
          <img src="${product.image}" alt="${product.name}">
          <button class="favorite-toggle new-favorite${imageHeart}${isFavorite ? " is-active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
        </div>
        <div class="new-product-info">
          <strong class="new-product-price">${formatPrice(product.price)}</strong>
          <a class="new-product-name" href="Товар.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          <div class="sale-rating" aria-label="Рейтинг ${product.rating} из 5"><span>${"★".repeat(product.rating)}</span><i>${emptyStars}</i></div>
          <button class="add-to-cart new-add-to-cart${product.featured ? " is-featured" : ""}" type="button" data-add-cart="${product.id}">В корзину</button>
        </div>
      </article>`;
    }
    if (product.sale) {
      const filledStars = "★".repeat(product.rating);
      const emptyStars = "☆".repeat(5 - product.rating);
      const hiddenImageHeart = product.imageHasBadges ? " image-heart" : "";
      return `<article class="product-card sale-product-card">
        <div class="sale-product-image">
          <img src="${product.image}" alt="${product.name}">
          ${product.imageHasBadges ? "" : '<span class="discount-badge">-50%</span>'}
          <button class="favorite-toggle sale-favorite${hiddenImageHeart}${isFavorite ? " is-active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
        </div>
        <div class="sale-product-info">
          <div class="sale-price-row"><div><strong>${formatPrice(product.price)}</strong><small>С картой</small></div><div class="regular-price"><span>${formatPrice(product.regularPrice)}</span><small>Обычная</small></div></div>
          <a class="sale-product-name" href="Товар.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          <div class="sale-rating" aria-label="Рейтинг ${product.rating} из 5"><span>${filledStars}</span><i>${emptyStars}</i></div>
          <button class="add-to-cart sale-add-to-cart${product.featured ? " is-featured" : ""}" type="button" data-add-cart="${product.id}">В корзину</button>
        </div>
      </article>`;
    }
    const productImage = product.image
      ? `<img class="product-photo" src="${product.image}" alt="${product.name}">`
      : `<span class="product-emoji" aria-hidden="true">${product.emoji}</span>`;
    const favoriteImageClass = product.imageHasHeart ? " image-heart" : "";
    const productVisualClass = product.image ? "product-visual product-visual--image" : "product-visual";
    return `<article class="product-card">
      <div class="${productVisualClass}" style="--product-tint:${product.tint}">
        ${productImage}
        <button class="favorite-toggle${favoriteImageClass}${isFavorite ? " is-active" : ""}" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <p class="product-price">${product.price} ₽<small> / шт.</small></p>
        <a class="product-name" href="Товар.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
        <div class="product-meta"><span>${product.description}</span><span class="stars" aria-label="Рейтинг 5 из 5">★★★★★</span></div>
        <button class="add-to-cart" type="button" data-add-cart="${product.id}">В корзину</button>
      </div>
    </article>`;
  }

  function renderPagination(totalPages, currentPage) {
    if (!paginationElement || totalPages <= 1) {
      if (paginationElement) paginationElement.innerHTML = "";
      return;
    }

    const pageButtons = Array.from({ length: totalPages }, (_, index) => {
      const pageNumber = index + 1;
      const current = pageNumber === currentPage;
      return `<button class="pagination-page${current ? " is-current" : ""}" type="button" data-page-number="${pageNumber}"${current ? ' aria-current="page"' : ""}>${pageNumber}</button>`;
    }).join("");

    paginationElement.innerHTML = `
      <button class="pagination-edge" type="button" data-page-number="1" aria-label="Первая страница"${currentPage === 1 ? " disabled" : ""}>«</button>
      <button class="pagination-edge" type="button" data-page-number="${Math.max(1, currentPage - 1)}" aria-label="Предыдущая страница"${currentPage === 1 ? " disabled" : ""}>‹</button>
      ${pageButtons}
      <button class="pagination-edge" type="button" data-page-number="${Math.min(totalPages, currentPage + 1)}" aria-label="Следующая страница"${currentPage === totalPages ? " disabled" : ""}>›</button>
      <button class="pagination-edge" type="button" data-page-number="${totalPages}" aria-label="Последняя страница"${currentPage === totalPages ? " disabled" : ""}>»</button>`;
  }

  function renderProducts() {
    if (saleListElement) saleListElement.innerHTML = products.filter((product) => product.sale).map(productCard).join("");
    if (newListElement) newListElement.innerHTML = products.filter((product) => product.newArrival).map(productCard).join("");
    if (previousListElement) previousListElement.innerHTML = products.filter((product) => product.previouslyBought).map(productCard).join("");
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q") || "";
    const category = params.get("category") || "";
    if (detailElement) {
      renderProductDetail(params.get("id"));
      return;
    }
    if (!listElement) return;
    const searchInput = document.querySelector("#site-search");
    if (searchInput) searchInput.value = query;
    const categorySelect = document.querySelector("[data-category-select]");
    if (categorySelect) categorySelect.value = category;
    const pageTitle = document.querySelector("[data-page-title]");
    if (pageTitle && category) pageTitle.textContent = (page === "category" && categoryPageNames[category]) || categoryNames[category] || "Все продукты";
    const categoryBreadcrumb = document.querySelector("[data-category-breadcrumb]");
    if (categoryBreadcrumb && category) categoryBreadcrumb.textContent = (page === "category" && categoryPageNames[category]) || categoryNames[category] || "Категория";

    let visibleProducts = products;
    if (page === "favorites") visibleProducts = visibleProducts.filter((product) => favorites.includes(product.id));
    if (category) visibleProducts = visibleProducts.filter((product) => product.category === category);
    if ((page === "category" || page === "favorites") && priceMinInput && priceMaxInput) {
      visibleProducts = visibleProducts.filter((product) => product.price >= appliedCategoryFilters.min && product.price <= appliedCategoryFilters.max);
      if (page === "category" && appliedCategoryFilters.types.length) {
        visibleProducts = visibleProducts.filter((product) => appliedCategoryFilters.types.some((type) => (product.filterTypes || []).includes(type)));
      }
      if (page === "category" && appliedCategoryFilters.inStock) visibleProducts = visibleProducts.filter((product) => product.inStock !== false);
      if (category === "молочные") visibleProducts.sort((first, second) => first.categoryOrder - second.categoryOrder);
    }
    if (query.trim()) {
      const normalizedQuery = query.trim().toLocaleLowerCase("ru");
      visibleProducts = visibleProducts.filter((product) => `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase("ru").includes(normalizedQuery));
    }
    if (page === "home") visibleProducts = visibleProducts.filter((product) => !product.sale && !product.newArrival && !product.previouslyBought).slice(0, 4);
    if (page === "products") {
      visibleProducts = [
        ...visibleProducts.filter((product) => product.newArrival || product.previouslyBought),
        ...visibleProducts.filter((product) => !product.newArrival && !product.previouslyBought)
      ];
      const pageSize = 8;
      const totalPages = Math.ceil(visibleProducts.length / pageSize);
      const requestedPage = Number(params.get("page"));
      const currentPage = Number.isInteger(requestedPage) && requestedPage > 0
        ? Math.min(requestedPage, Math.max(totalPages, 1))
        : 1;
      renderPagination(totalPages, currentPage);
      visibleProducts = visibleProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    }
    if (page === "favorites") {
      const totalFavorites = visibleProducts.length;
      visibleProducts = visibleProducts.slice(0, favoritesVisibleCount);
      if (showMoreFavoritesButton) showMoreFavoritesButton.hidden = totalFavorites <= favoritesVisibleCount;
    }
    listElement.innerHTML = visibleProducts.map(productCard).join("");
    if (emptyMessage) emptyMessage.hidden = visibleProducts.length > 0;
    const emptyState = document.querySelector("[data-empty-state]");
    if (emptyState) emptyState.hidden = visibleProducts.length > 0;
    if (page === "cart") renderCart();
  }

  function renderProductDetail(id) {
    if (!detailElement) return;
    const product = products.find((item) => item.id === id);
    if (!product) {
      detailElement.innerHTML = `<div class="detail-not-found"><h1>Товар не найден</h1><p>Выберите товар из каталога, чтобы посмотреть подробности.</p><a class="primary-link" href="Все%20продукты.html">Перейти к продуктам</a></div>`;
      return;
    }
    const isFavorite = favorites.includes(product.id);
    const filledStars = "★".repeat(product.rating || 0);
    const emptyStars = "☆".repeat(5 - (product.rating || 0));
    const galleryImages = product.image ? Array.from({ length: 5 }, () => product.image) : [];
    const gallery = product.image
      ? `<div class="detail-gallery">
          <div class="detail-thumbnails" aria-label="Фотографии товара">${galleryImages.map((image, index) => `<button class="detail-thumbnail${index === 0 ? " is-active" : ""}" type="button" data-gallery-image="${image}" aria-label="Фото ${index + 1}" aria-pressed="${index === 0}"><img src="${image}" alt=""></button>`).join("")}</div>
          <div class="detail-main-image">
            ${product.discountLabel ? `<span class="detail-discount">${product.discountLabel}</span>` : ""}
            <img src="${product.image}" alt="${product.name}" data-main-product-image>
          </div>
        </div>`
      : `<div class="detail-visual" style="--product-tint:${product.tint}"><span aria-hidden="true">${product.emoji}</span></div>`;
    const regularPrice = product.regularPrice && product.regularPrice > product.price
      ? `<div class="detail-old-price"><span>${formatPrice(product.regularPrice)}</span><small>Обычная цена</small></div>`
      : "";
    const recommendationIds = ["previous-salami-slices", "new-salami-pack", "previous-sausage", "milk"];
    const recommendations = recommendationIds
      .map((recommendationId) => products.find((item) => item.id === recommendationId))
      .filter((item) => item && item.id !== product.id);
    const recommendationCards = recommendations.map((item) => {
      const itemIsFavorite = favorites.includes(item.id);
      const image = item.image
        ? `<img src="${item.image}" alt="${item.name}">`
        : `<span class="related-product-emoji" aria-hidden="true">${item.emoji}</span>`;
      return `<article class="related-product-card">
        <div class="related-product-image">${image}
          <button class="favorite-toggle${item.imageHasHeart ? " image-heart" : ""}${itemIsFavorite ? " is-active" : ""}" type="button" data-favorite="${item.id}" aria-label="${itemIsFavorite ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${itemIsFavorite}">${itemIsFavorite ? "♥" : "♡"}</button>
        </div>
        <div class="related-product-info">
          <strong>${formatPrice(item.price)}</strong>
          <a href="Товар.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
          <div class="sale-rating" aria-label="Рейтинг ${item.rating || 0} из 5"><span>${"★".repeat(item.rating || 0)}</span><i>${"☆".repeat(5 - (item.rating || 0))}</i></div>
          <button class="add-to-cart" type="button" data-add-cart="${item.id}">В корзину</button>
        </div>
      </article>`;
    }).join("");
    detailElement.innerHTML = `<div class="product-detail-page">
      <div class="breadcrumbs"><a href="index.html">Главная</a><span>/</span><a href="Категории.html">Каталог</a><span>/</span><a href="Категория.html?category=${encodeURIComponent(product.category)}">${categoryNames[product.category] || "Продукты"}</a><span>/</span><span>${product.name}</span></div>
      <h1 class="detail-page-title">${product.name}</h1>
      <div class="detail-meta">
        <span>арт. ${product.sku || product.id}</span>
        <span class="detail-rating-stars" aria-label="Рейтинг ${product.rating || 0} из 5">${filledStars}<i>${emptyStars}</i></span>
        <a href="#product-reviews">${product.reviewCount || 0} отзыва</a>
        <button type="button" class="detail-share" data-share-product>Поделиться</button>
        <button type="button" class="detail-favorite-link${isFavorite ? " is-active" : ""}" data-favorite="${product.id}" aria-pressed="${isFavorite}"><span aria-hidden="true">${isFavorite ? "♥" : "♡"}</span>${isFavorite ? "В избранном" : "В избранное"}</button>
      </div>
      <article class="detail-layout">
        ${gallery}
        <div class="detail-copy">
          <div class="detail-prices">${regularPrice}<div class="detail-current-price">${formatPrice(product.price)}<small>С картой Северяночки ⓘ</small></div></div>
          <div class="detail-actions">
            <button class="add-to-cart" type="button" data-add-cart="${product.id}"><span aria-hidden="true">🛒</span> В корзину</button>
          </div>
          <dl class="detail-specifications">
            <div><dt>Бренд</dt><dd>${product.brand || "Северяночка"}</dd></div>
            <div><dt>Страна производителя</dt><dd>${product.country || "Россия"}</dd></div>
            <div><dt>Упаковка</dt><dd>${product.packageSize || product.description}</dd></div>
          </dl>
        </div>
      </article>
      <section class="detail-reviews" id="product-reviews">
        <h2>Отзывы покупателей</h2>
        <p><span class="detail-rating-stars">${filledStars}<i>${emptyStars}</i></span> ${product.reviewCount || 0} отзыва</p>
      </section>
      <section class="related-products-section">
        <h2>С этим товаром покупают</h2>
        <div class="related-products-grid">${recommendationCards}</div>
      </section>
    </div>`;
  }

  function renderCart() {
    const itemsElement = document.querySelector("[data-cart-items]");
    const summary = document.querySelector("[data-cart-summary]");
    const emptyState = document.querySelector("[data-empty-state]");
    const toolbar = document.querySelector("[data-cart-toolbar]");
    const selectAllCheckbox = document.querySelector("[data-cart-select-all]");
    const cartItemCount = document.querySelector("[data-cart-item-count]");
    const bonusToggle = document.querySelector("[data-use-bonuses]");
    if (!itemsElement) return;
    const items = cart.map((item) => ({ product: products.find((product) => product.id === item.id), quantity: item.quantity })).filter((item) => item.product);
    if (items.length === 0) {
      itemsElement.innerHTML = "";
      if (summary) summary.hidden = true;
      if (emptyState) emptyState.hidden = false;
      if (toolbar) toolbar.hidden = true;
      if (cartItemCount) cartItemCount.hidden = true;
      return;
    }
    if (summary) summary.hidden = false;
    if (emptyState) emptyState.hidden = true;
    if (toolbar) toolbar.hidden = false;
    if (cartItemCount) {
      cartItemCount.textContent = String(cart.reduce((sum, item) => sum + item.quantity, 0));
      cartItemCount.hidden = false;
    }
    const selectableItems = items.filter((item) => item.product.inStock !== false);
    if (selectAllCheckbox) {
      selectAllCheckbox.checked = selectableItems.length > 0 && selectableItems.every((item) => selectedCartIds.has(item.product.id));
      selectAllCheckbox.indeterminate = selectableItems.some((item) => selectedCartIds.has(item.product.id)) && !selectAllCheckbox.checked;
      selectAllCheckbox.disabled = selectableItems.length === 0;
    }
    if (bonusToggle) bonusToggle.checked = useBonuses;
    itemsElement.innerHTML = items.map(({ product, quantity }) => {
      const available = product.inStock !== false;
      const regularPrice = product.regularPrice && product.regularPrice > product.price
        ? `<span class="cart-old-price">${formatPrice(product.regularPrice)}</span>`
        : "";
      const thumbnail = product.image
        ? `<img src="${product.image}" alt="${product.name}">`
        : `<span aria-hidden="true">${product.emoji}</span>`;
      return `<article class="cart-row${available ? "" : " cart-row--unavailable"}">
        <label class="cart-select"><input type="checkbox" data-cart-select="${product.id}" aria-label="Выбрать ${product.name}"${selectedCartIds.has(product.id) && available ? " checked" : ""}${available ? "" : " disabled"}></label>
        <a class="cart-thumbnail" href="Товар.html?id=${encodeURIComponent(product.id)}">${thumbnail}</a>
        <div class="cart-product-details"><a class="cart-product-name" href="Товар.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          <div class="cart-product-price">${formatPrice(product.price)} <small>за шт.</small>${regularPrice}</div>
          ${available
            ? `<div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Уменьшить количество">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Увеличить количество">+</button></div>`
            : '<span class="cart-unavailable-label">Нет в наличии</span>'}
        </div>
        <div class="cart-line-total">${available ? formatPrice(product.price * quantity) : "Нет в наличии"}<button class="remove-item" type="button" data-remove-cart="${product.id}">Удалить</button></div>
      </article>`;
    }).join("");
    const selectedItems = items.filter(({ product }) => product.inStock !== false && selectedCartIds.has(product.id));
    const subtotalAmount = selectedItems.reduce((sum, item) => sum + (item.product.regularPrice || item.product.price) * item.quantity, 0);
    const discount = selectedItems.reduce((sum, item) => sum + Math.max(0, (item.product.regularPrice || item.product.price) - item.product.price) * item.quantity, 0);
    const amountBeforeBonuses = subtotalAmount - discount;
    const bonusDiscount = useBonuses ? Math.min(200, amountBeforeBonuses) : 0;
    const total = amountBeforeBonuses - bonusDiscount;
    const subtotalElement = document.querySelector("[data-cart-subtotal]");
    const totalElement = document.querySelector("[data-cart-total]");
    const discountElement = document.querySelector("[data-cart-discount]");
    const bonusElement = document.querySelector("[data-cart-bonus]");
    const bonusRow = document.querySelector("[data-bonus-row]");
    const summaryCount = document.querySelector("[data-cart-summary-count]");
    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotalAmount);
    if (totalElement) totalElement.textContent = formatPrice(total);
    if (discountElement) discountElement.textContent = `−${formatPrice(discount)}`;
    if (bonusElement) bonusElement.textContent = `−${formatPrice(bonusDiscount)}`;
    if (bonusRow) bonusRow.hidden = bonusDiscount === 0;
    if (summaryCount) {
      const count = selectedItems.length;
      const suffix = count % 10 === 1 && count % 100 !== 11 ? "товар" : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14) ? "товара" : "товаров";
      summaryCount.textContent = `${count} ${suffix}`;
    }
  }

  function addToCart(id) {
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity += 1;
    else {
      cart.push({ id, quantity: 1 });
      selectedCartIds.add(id);
    }
    saveState();
    renderCart();
    showToast("Товар добавлен в корзину");
  }

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter((favoriteId) => favoriteId !== id);
      showToast("Товар удалён из избранного");
    } else {
      favorites.push(id);
      showToast("Товар добавлен в избранное");
    }
    saveState();
    renderProducts();
  }

  async function shareProductLink() {
    const shareData = { title: document.title, url: window.location.href };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Не удалось поделиться товаром:", error);
          showToast("Не удалось поделиться ссылкой на товар");
        }
      }
      return;
    }
    if (!navigator.clipboard) {
      showToast("Копирование ссылки недоступно в этом браузере");
      return;
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast("Ссылка на товар скопирована");
    } catch (error) {
      console.error("Не удалось скопировать ссылку на товар:", error);
      showToast("Не удалось скопировать ссылку на товар");
    }
  }

  document.querySelectorAll(".catalog-button").forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const columns = [
      [
        { label: "Молоко, сыр, яйцо", category: "молочные" },
        { label: "Хлеб", category: "хлеб" },
        { label: "Фрукты и овощи", category: "овощи" },
        { label: "Замороженные продукты", category: "готовые" }
      ],
      [
        { label: "Напитки", category: "напитки" },
        { label: "Кондитерские изделия", category: "хлеб" },
        { label: "Чай, кофе", category: "напитки" }
      ],
      [
        { label: "Бакалея", category: "бакалея" },
        { label: "Здоровое питание", category: "овощи" },
        { label: "Зоотовары" }
      ],
      [
        { label: "Непродовольственные товары" },
        { label: "Детское питание", category: "молочные" },
        { label: "Мясо, птица, колбаса", category: "мясные" }
      ]
    ];
    if (panel) {
      panel.innerHTML = columns.map((column) => `<div class="catalog-column">${column.map((item) => {
        const href = item.category
          ? `Категория.html?category=${encodeURIComponent(item.category)}`
          : "Все%20продукты.html";
        return `<a href="${href}">${item.label}</a>`;
      }).join("")}</div>`).join("");
    }

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.style.top = `${button.closest(".site-header").getBoundingClientRect().bottom}px`;
        panel.hidden = isExpanded;
      }
    });
  });
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.target.closest(".catalog-wrap")) return;
    document.querySelectorAll(".catalog-button[aria-expanded='true']").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (panel) panel.hidden = true;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".catalog-button[aria-expanded='true']").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (panel) panel.hidden = true;
      button.focus();
    });
  });
  const profileButtons = document.querySelectorAll(".profile-button");
  if (profileButtons.length) {
    const authOverlay = document.createElement("div");
    authOverlay.className = "auth-overlay";
    authOverlay.hidden = true;
    authOverlay.innerHTML = `
      <section class="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button class="auth-close" type="button" aria-label="Закрыть окно">×</button>
        <h2 id="auth-title">Вход</h2>
        <form class="auth-form">
          <label for="auth-phone">Телефон</label>
          <input id="auth-phone" name="phone" type="tel" autocomplete="tel" value="+998">
          <button class="auth-submit" type="submit">Вход</button>
        </form>
        <div class="auth-options">
          <button class="auth-register" type="button">Регистрация</button>
          <button class="auth-forgot" type="button">Забыли пароль?</button>
        </div>
      </section>`;
    document.body.append(authOverlay);

    let activeProfileButton;
    const closeAuthDialog = () => {
      authOverlay.hidden = true;
      document.body.classList.remove("auth-open");
      profileButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
      if (activeProfileButton) activeProfileButton.focus();
    };

    profileButtons.forEach((button) => {
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", () => {
        activeProfileButton = button;
        authOverlay.hidden = false;
        document.body.classList.add("auth-open");
        button.setAttribute("aria-expanded", "true");
        authOverlay.querySelector("#auth-phone").focus();
      });
    });

    authOverlay.querySelector(".auth-close").addEventListener("click", closeAuthDialog);
    authOverlay.addEventListener("click", (event) => {
      if (event.target === authOverlay) closeAuthDialog();
    });
    document.addEventListener("keydown", (event) => {
      if (authOverlay.hidden) return;
      if (event.key === "Escape") closeAuthDialog();
    });
    authOverlay.querySelector(".auth-form").addEventListener("submit", (event) => {
      event.preventDefault();
      showToast("Вход по телефону скоро станет доступен.");
    });
    authOverlay.querySelector(".auth-register").addEventListener("click", () => {
      showToast("Регистрация скоро станет доступна.");
    });
    authOverlay.querySelector(".auth-forgot").addEventListener("click", () => {
      showToast("Восстановление пароля скоро станет доступно.");
    });
  }
  const storeMap = document.querySelector("[data-store-map]");
  document.querySelectorAll("[data-store-location]").forEach((button) => {
    button.addEventListener("click", () => {
      const location = button.dataset.storeLocation;
      storeMap.src = `https://maps.google.com/maps?q=${encodeURIComponent(location)}&output=embed`;
      document.querySelectorAll("[data-store-location]").forEach((locationButton) => {
        const isSelected = locationButton === button;
        locationButton.classList.toggle("is-active", isSelected);
        locationButton.setAttribute("aria-pressed", String(isSelected));
      });
    });
  });
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const selectAllCartCheckbox = event.target.closest("[data-cart-select-all]");
    if (selectAllCartCheckbox instanceof HTMLInputElement) {
      selectedCartIds = new Set(selectAllCartCheckbox.checked
        ? cart.filter((item) => {
          const product = products.find((entry) => entry.id === item.id);
          return product && product.inStock !== false;
        }).map((item) => item.id)
        : []);
      renderCart();
    }
    const selectCartCheckbox = event.target.closest("[data-cart-select]");
    if (selectCartCheckbox instanceof HTMLInputElement) {
      const id = selectCartCheckbox.dataset.cartSelect;
      if (id) {
        if (selectCartCheckbox.checked) selectedCartIds.add(id);
        else selectedCartIds.delete(id);
      }
      renderCart();
    }
    if (event.target.closest("[data-remove-selected]")) {
      cart = cart.filter((item) => !selectedCartIds.has(item.id));
      selectedCartIds = new Set(cart.map((item) => item.id));
      saveState();
      renderCart();
      showToast("Выбранные товары удалены");
    }
    const galleryThumbnail = event.target.closest("[data-gallery-image]");
    if (galleryThumbnail && detailElement) {
      const mainImage = detailElement.querySelector("[data-main-product-image]");
      if (mainImage) mainImage.src = galleryThumbnail.dataset.galleryImage;
      detailElement.querySelectorAll("[data-gallery-image]").forEach((thumbnail) => {
        const isSelected = thumbnail === galleryThumbnail;
        thumbnail.classList.toggle("is-active", isSelected);
        thumbnail.setAttribute("aria-pressed", String(isSelected));
      });
    }
    if (event.target.closest("[data-share-product]")) shareProductLink();
    if (!event.target.closest(".catalog-wrap")) {
      document.querySelectorAll(".catalog-button").forEach((button) => {
        button.setAttribute("aria-expanded", "false");
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });
    }
    const favoriteButton = event.target.closest("[data-favorite]");
    if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
    const addButton = event.target.closest("[data-add-cart]");
    if (addButton) addToCart(addButton.dataset.addCart);
    const quantityButton = event.target.closest("[data-quantity]");
    if (quantityButton) {
      const item = cart.find((entry) => entry.id === quantityButton.dataset.quantity);
      if (item) {
        item.quantity += Number(quantityButton.dataset.change);
        cart = cart.filter((entry) => entry.quantity > 0);
        selectedCartIds = new Set(cart.map((entry) => entry.id));
        saveState();
        renderCart();
      }
    }
    const removeButton = event.target.closest("[data-remove-cart]");
    if (removeButton) {
      cart = cart.filter((item) => item.id !== removeButton.dataset.removeCart);
      selectedCartIds.delete(removeButton.dataset.removeCart);
      saveState();
      renderCart();
      showToast("Товар удалён из корзины");
    }
  });
  if (paginationElement) {
    paginationElement.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const pageButton = event.target.closest("[data-page-number]");
      if (!(pageButton instanceof HTMLButtonElement) || pageButton.disabled) return;
      const target = new URL(window.location.href);
      target.searchParams.set("page", pageButton.dataset.pageNumber);
      window.location.href = target.href;
    });
  }

  const searchForm = document.querySelector(".search-form");
  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = searchForm.querySelector("input");
      const query = input ? input.value.trim() : "";
      const target = new URL("Все продукты.html", window.location.href);
      if (query) target.searchParams.set("q", query);
      window.location.href = target.href;
    });
  }
  const categorySelect = document.querySelector("[data-category-select]");
  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      const target = new URL("Все продукты.html", window.location.href);
      const query = new URLSearchParams(window.location.search).get("q");
      if (categorySelect.value) target.searchParams.set("category", categorySelect.value);
      if (query) target.searchParams.set("q", query);
      window.location.href = target.href;
    });
  }
  function renderCategoryFilterChips() {
    if (!activeFiltersElement || !filterChipsElement) return;
    const chips = [];
    if (appliedCategoryFilters.min !== priceFilterDefaults.min || appliedCategoryFilters.max !== priceFilterDefaults.max) {
      chips.push({ label: `Цена от ${appliedCategoryFilters.min} до ${appliedCategoryFilters.max} ₽`, value: "price" });
    }
    appliedCategoryFilters.types.forEach((type) => chips.push({ label: type, value: `type:${type}` }));
    if (appliedCategoryFilters.inStock) chips.push({ label: "В наличии", value: "stock" });
    activeFiltersElement.hidden = chips.length === 0;
    filterChipsElement.innerHTML = chips.length
      ? `<span class="filter-count-chip">Фильтр ${chips.length}</span>${chips.map((chip) => `<button type="button" class="filter-chip" data-remove-filter="${chip.value}">${chip.label}<span aria-hidden="true">×</span></button>`).join("")}`
      : "";
  }
  function applyCategoryFilters() {
    if (!priceMinInput || !priceMaxInput) return;
    appliedCategoryFilters = {
      min: Number(priceMinInput.value),
      max: Number(priceMaxInput.value),
      types: productTypeFilters.filter((input) => input.checked).map((input) => input.value),
      inStock: Boolean(inStockFilter && inStockFilter.checked)
    };
    renderCategoryFilterChips();
    renderProducts();
  }
  function updatePriceTrack() {
    if (!priceMinInput || !priceMaxInput || !priceRangeMin || !priceRangeMax || !priceSlider) return;
    const min = Number(priceRangeMin.min);
    const max = Number(priceRangeMin.max);
    const lowPercent = ((Number(priceRangeMin.value) - min) / (max - min)) * 100;
    const highPercent = ((Number(priceRangeMax.value) - min) / (max - min)) * 100;
    priceSlider.style.background = `linear-gradient(to right, #dedede ${lowPercent}%, var(--green) ${lowPercent}%, var(--green) ${highPercent}%, #dedede ${highPercent}%)`;
  }
  function syncPriceControls(changedInput) {
    if (!priceMinInput || !priceMaxInput || !priceRangeMin || !priceRangeMax) return;
    const minimum = Number(priceMinInput.min);
    const maximum = Number(priceMinInput.max);
    let low = Math.min(maximum, Math.max(minimum, Number(priceMinInput.value) || minimum));
    let high = Math.min(maximum, Math.max(minimum, Number(priceMaxInput.value) || maximum));
    if (low > high) {
      if (changedInput === priceMinInput || changedInput === priceRangeMin) low = high;
      else high = low;
    }
    priceMinInput.value = String(low);
    priceMaxInput.value = String(high);
    priceRangeMin.value = String(low);
    priceRangeMax.value = String(high);
    updatePriceTrack();
    if (page === "favorites") renderProducts();
  }
  [priceMinInput, priceMaxInput].forEach((input) => {
    if (input) input.addEventListener("input", () => syncPriceControls(input));
  });
  [priceRangeMin, priceRangeMax].forEach((input) => {
    if (input) input.addEventListener("input", () => {
      if (!priceMinInput || !priceMaxInput) return;
      priceMinInput.value = priceRangeMin.value;
      priceMaxInput.value = priceRangeMax.value;
      syncPriceControls(input);
    });
  });
  const clearPriceFilter = document.querySelector("[data-clear-price-filter]");
  if (clearPriceFilter) clearPriceFilter.addEventListener("click", () => {
    if (!priceMinInput || !priceMaxInput) return;
    priceMinInput.value = priceMinInput.min;
    priceMaxInput.value = priceMaxInput.max;
    syncPriceControls(priceMaxInput);
    applyCategoryFilters();
  });
  if (showMoreFavoritesButton) showMoreFavoritesButton.addEventListener("click", () => {
    favoritesVisibleCount += 6;
    renderProducts();
  });
  const bonusToggle = document.querySelector("[data-use-bonuses]");
  if (bonusToggle) bonusToggle.addEventListener("change", () => {
    useBonuses = bonusToggle.checked;
    renderCart();
  });
  const applyFiltersButton = document.querySelector("[data-apply-filters]");
  if (applyFiltersButton) applyFiltersButton.addEventListener("click", applyCategoryFilters);
  const clearAllFiltersButton = document.querySelector("[data-clear-all-filters]");
  if (clearAllFiltersButton) clearAllFiltersButton.addEventListener("click", () => {
    if (!priceMinInput || !priceMaxInput) return;
    priceMinInput.value = String(priceFilterDefaults.min);
    priceMaxInput.value = String(priceFilterDefaults.max);
    productTypeFilters.forEach((input) => { input.checked = false; });
    if (inStockFilter) inStockFilter.checked = false;
    syncPriceControls(priceMaxInput);
    applyCategoryFilters();
  });
  if (filterChipsElement) filterChipsElement.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const chip = event.target.closest("[data-remove-filter]");
    if (!chip || !priceMinInput || !priceMaxInput) return;
    const filter = chip.getAttribute("data-remove-filter");
    if (filter === "price") {
      priceMinInput.value = String(priceFilterDefaults.min);
      priceMaxInput.value = String(priceFilterDefaults.max);
      syncPriceControls(priceMaxInput);
    } else if (filter === "stock" && inStockFilter) {
      inStockFilter.checked = false;
    } else if (filter && filter.startsWith("type:")) {
      const type = filter.slice(5);
      const checkbox = productTypeFilters.find((input) => input.value === type);
      if (checkbox) checkbox.checked = false;
    }
    applyCategoryFilters();
  });
  const checkoutButton = document.querySelector("[data-checkout]");
  if (checkoutButton) checkoutButton.addEventListener("click", () => showToast("Спасибо! Оформление заказа скоро станет доступно."));

  updateCounts();
  updatePriceTrack();
  renderCategoryFilterChips();
  renderProducts();
  if (page === "cart") renderCart();
})();