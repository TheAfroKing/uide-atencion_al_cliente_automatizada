/* ==========================================================================
   PasoUrbano — Lógica interactiva del eCommerce Demo + Chatling SDK
   Proyecto UIDE · Vinculación con la Sociedad · Grupo 8
   ========================================================================== */

const FREE_SHIPPING_THRESHOLD = 80;
const CART_STORAGE_KEY = "pasourbano_demo_cart_v1";

const PRODUCTS = [
  {
    id: "aeropulse-pro",
    name: "AeroPulse Pro",
    category: "Running",
    price: 89.9,
    oldPrice: 105.0,
    badge: "-15%",
    badgeType: "sale",
    rating: "4.9 (128 reseñas)",
    image: "./assets/img/shoe-running.jpg",
    description:
      "Zapatilla ligera con espuma de alto retorno y malla respirable, ideal para entrenamiento diario y carreras urbanas.",
    specs: [
      "Capellada de malla técnica transpirable",
      "Entresuela amortiguada de doble densidad",
      "Peso aproximado: 245 g (talla 41)"
    ],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: "quito-minimal-low",
    name: "Quito Minimal Low",
    category: "Urbano",
    price: 74.5,
    oldPrice: null,
    badge: "Más vendido",
    badgeType: "default",
    rating: "4.8 (96 reseñas)",
    image: "./assets/img/shoe-urban.jpg",
    description:
      "Diseño minimalista en cuero blanco con detalle en gamuza arena y suela de caucho natural que combina con todo.",
    specs: [
      "Exterior en cuero sintético premium y gamuza",
      "Plantilla acolchada de espuma viscoelástica",
      "Suela antideslizante cosida 360°"
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: "cotopaxi-trail-gtx",
    name: "Cotopaxi Trail GTX",
    category: "Trail",
    price: 112.0,
    oldPrice: null,
    badge: "Nuevo",
    badgeType: "default",
    rating: "4.9 (64 reseñas)",
    image: "./assets/img/shoe-trail.jpg",
    description:
      "Calzado todoterreno con tacos profundos de agarre y refuerzo en puntera para senderos de montaña y clima variable.",
    specs: [
      "Membrana repelente al agua",
      "Suela con tracción multidireccional",
      "Estabilizador de talón para terrenos irregulares"
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: "pacifico-canvas-navy",
    name: "Pacífico Canvas Navy",
    category: "Casual",
    price: 58.0,
    oldPrice: null,
    badge: "Esencial",
    badgeType: "default",
    rating: "4.7 (112 reseñas)",
    image: "./assets/img/shoe-casual.jpg",
    description:
      "Zapatilla casual de lona y gamuza en azul marino con suela vulcanizada flexible para máxima comodidad diaria.",
    specs: [
      "Lona de algodón de alta resistencia",
      "Forro interno suave que evita rozaduras",
      "Fácil limpieza con paño húmedo"
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42]
  },
  {
    id: "andes-oxford-cuero",
    name: "Andes Oxford Cuero",
    category: "Formal",
    price: 96.0,
    oldPrice: 110.0,
    badge: "Cuero genuino",
    badgeType: "sale",
    rating: "4.8 (51 reseñas)",
    image: "./assets/img/shoe-formal.jpg",
    description:
      "Zapato formal estilo Oxford en cuero café espresso con acabados artesanales para oficina y eventos especiales.",
    specs: [
      "100% cuero vacuno con acabado pulido",
      "Plantilla anatómica para jornadas largas",
      "Tacón con base de goma silenciosa"
    ],
    sizes: [39, 40, 41, 42, 43, 44]
  },
  {
    id: "sierra-chelsea-suede",
    name: "Sierra Chelsea Suede",
    category: "Botas",
    price: 104.5,
    oldPrice: null,
    badge: "Edición limitada",
    badgeType: "default",
    rating: "4.9 (73 reseñas)",
    image: "./assets/img/shoe-boot.jpg",
    description:
      "Botín Chelsea en gamuza color miel con paneles elásticos laterales para calzar sin esfuerzo y estilo atemporal.",
    specs: [
      "Gamuza tratada resistente a salpicaduras",
      "Tirador trasero reforzado",
      "Suela robusta con excelente aislamiento térmico"
    ],
    sizes: [37, 38, 39, 40, 41, 42, 43]
  }
];

const state = {
  category: "Todos",
  search: "",
  sort: "featured",
  cart: loadCart(),
  activeProduct: null,
  selectedSize: null
};

// Referencias al DOM
const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const catalogCount = document.getElementById("catalog-count");
const categoryFilters = document.getElementById("category-filters");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const productModal = document.getElementById("product-modal");
const closeProductModalBtn = document.getElementById("close-product-modal");
const modalImg = document.getElementById("modal-img");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalRating = document.getElementById("modal-rating");
const modalPrice = document.getElementById("modal-price");
const modalOldPrice = document.getElementById("modal-old-price");
const modalDesc = document.getElementById("modal-desc");
const modalSpecs = document.getElementById("modal-specs");
const modalSizes = document.getElementById("modal-sizes");
const modalAddBtn = document.getElementById("modal-add-btn");
const modalAskAiBtn = document.getElementById("modal-ask-ai-btn");

const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartShippingEl = document.getElementById("cart-shipping");
const shippingTextEl = document.getElementById("shipping-text");
const shippingBarEl = document.getElementById("shipping-bar");
const checkoutBtn = document.getElementById("checkout-btn");

const checkoutModal = document.getElementById("checkout-modal");
const closeCheckoutModalBtn = document.getElementById("close-checkout-modal");
const checkoutDoneBtn = document.getElementById("checkout-done-btn");
const checkoutSummaryEl = document.getElementById("checkout-summary");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignorar en modos privados sin almacenamiento
  }
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3600);
}

/* ==========================================================================
   Integración con el Widget SDK de Chatling (window.Chatling)
   ========================================================================== */
function openChatlingAssistant(optionalPrompt = "") {
  if (window.Chatling && typeof window.Chatling.open === "function") {
    window.Chatling.open();
    if (optionalPrompt) {
      if (typeof window.Chatling.sendMessage === "function") {
        try {
          window.Chatling.sendMessage(optionalPrompt);
          return;
        } catch {
          // Si el modo actual no permite sendMessage, copiamos la sugerencia
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(optionalPrompt).catch(() => {});
      }
      showToast("Asistente abierto. Pregunta sugerida lista para consultar.");
    }
    return;
  }

  showToast("El asistente virtual Chatling está cargando. También puedes abrirlo desde la esquina inferior derecha.");
}

/* ==========================================================================
   Renderizado del catálogo
   ========================================================================== */
function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "Todos" || product.category === state.category;
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (state.sort === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

function renderCatalog() {
  const items = getFilteredProducts();
  catalogCount.textContent =
    items.length === 1
      ? "Mostrando 1 modelo disponible"
      : `Mostrando ${items.length} modelos disponibles`;

  if (items.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = items
    .map((product) => {
      const badgeClass =
        product.badgeType === "sale"
          ? "product-card__badge product-card__badge--sale"
          : "product-card__badge";
      const oldPriceMarkup = product.oldPrice
        ? `<span class="price-old">${formatCurrency(product.oldPrice)}</span>`
        : "";
      const minSize = product.sizes[0];
      const maxSize = product.sizes[product.sizes.length - 1];

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-card__media" data-action="quick-view" data-id="${product.id}">
            <span class="${badgeClass}">${product.badge}</span>
            <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" width="480" height="360" />
          </div>
          <div class="product-card__body">
            <div class="product-card__top">
              <span>${product.category}</span>
              <span>★ ${product.rating.split(" ")[0]}</span>
            </div>
            <h3 class="product-card__title">${product.name}</h3>
            <p class="product-card__desc">${product.description}</p>
            <div class="product-card__price-row">
              <div>
                ${oldPriceMarkup}
                <strong class="price-current">${formatCurrency(product.price)}</strong>
              </div>
              <span class="product-card__sizes">EU ${minSize}–${maxSize}</span>
            </div>
            <div class="product-card__actions">
              <button type="button" class="btn btn--primary btn--sm" data-action="quick-add" data-id="${product.id}">
                Agregar al carrito
              </button>
              <button type="button" class="btn btn--secondary btn--sm" data-action="quick-view" data-id="${product.id}">
                Ver detalle
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Modal de vista rápida
   ========================================================================== */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProduct = product;
  state.selectedSize = product.sizes[Math.floor(product.sizes.length / 2)];

  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalRating.textContent = `★ ${product.rating}`;
  modalPrice.textContent = formatCurrency(product.price);
  modalOldPrice.textContent = product.oldPrice ? formatCurrency(product.oldPrice) : "";
  modalDesc.textContent = product.description;

  modalSpecs.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join("");
  renderSizeButtons(product.sizes);

  productModal.showModal();
}

function renderSizeButtons(sizes) {
  modalSizes.innerHTML = sizes
    .map(
      (size) => `
      <button
        type="button"
        class="size-btn ${size === state.selectedSize ? "is-selected" : ""}"
        data-size="${size}"
      >${size}</button>
    `
    )
    .join("");
}

/* ==========================================================================
   Carrito de compras
   ========================================================================== */
function addToCart(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenSize = size || product.sizes[Math.floor(product.sizes.length / 2)];
  const existing = state.cart.find((item) => item.id === product.id && item.size === chosenSize);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      qty: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`Agregado: ${product.name} (Talla EU ${chosenSize})`);
}

function updateCartQty(productId, size, delta) {
  const item = state.cart.find((entry) => entry.id === productId && entry.size === size);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId, size) {
  state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = String(totalQty);
  cartSubtotalEl.textContent = formatCurrency(subtotal);
  checkoutBtn.disabled = state.cart.length === 0;

  if (subtotal === 0) {
    cartShippingEl.textContent = "Por calcular";
    shippingTextEl.textContent = `Agrega ${formatCurrency(FREE_SHIPPING_THRESHOLD)} para obtener envío gratis.`;
    shippingBarEl.style.width = "0%";
  } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    cartShippingEl.textContent = "GRATIS";
    shippingTextEl.textContent = "¡Genial! Tu pedido incluye envío gratis a todo el Ecuador.";
    shippingBarEl.style.width = "100%";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    cartShippingEl.textContent = "$5.00";
    shippingTextEl.textContent = `Te faltan ${formatCurrency(remaining)} para envío gratis.`;
    shippingBarEl.style.width = `${pct}%`;
  }

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>Tu carrito está vacío.</p>
        <p>Explora el catálogo y agrega tu calzado favorito.</p>
      </div>
    `;
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" width="72" height="72" />
        <div>
          <p class="cart-item__title">${item.name}</p>
          <p class="cart-item__meta">Talla EU ${item.size} · ${formatCurrency(item.price)}</p>
          <div class="cart-item__bottom">
            <div class="qty-control">
              <button type="button" data-cart-action="dec" data-id="${item.id}" data-size="${item.size}" aria-label="Disminuir cantidad">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-action="inc" data-id="${item.id}" data-size="${item.size}" aria-label="Aumentar cantidad">+</button>
            </div>
            <button type="button" class="remove-btn" data-cart-action="remove" data-id="${item.id}" data-size="${item.size}">Quitar</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}

function closeCartDrawer() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}

/* ==========================================================================
   Eventos
   ========================================================================== */
categoryFilters.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-category]");
  if (!btn) return;

  state.category = btn.dataset.category;
  categoryFilters.querySelectorAll(".chip").forEach((chip) => {
    const active = chip === btn;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderCatalog();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderCatalog();
});

resetFiltersBtn.addEventListener("click", () => {
  state.category = "Todos";
  state.search = "";
  state.sort = "featured";
  searchInput.value = "";
  sortSelect.value = "featured";
  categoryFilters.querySelectorAll(".chip").forEach((chip) => {
    const active = chip.dataset.category === "Todos";
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
});

productGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;

  const { action, id } = trigger.dataset;
  if (action === "quick-view") {
    openProductModal(id);
  } else if (action === "quick-add") {
    addToCart(id);
  }
});

modalSizes.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-size]");
  if (!btn || !state.activeProduct) return;

  state.selectedSize = Number(btn.dataset.size);
  renderSizeButtons(state.activeProduct.sizes);
});

modalAddBtn.addEventListener("click", () => {
  if (!state.activeProduct) return;
  addToCart(state.activeProduct.id, state.selectedSize);
  productModal.close();
  openCartDrawer();
});

modalAskAiBtn.addEventListener("click", () => {
  const modelName = state.activeProduct ? state.activeProduct.name : "este modelo";
  productModal.close();
  openChatlingAssistant(`Hola, quiero más información sobre el calzado ${modelName} en talla EU ${state.selectedSize}.`);
});

closeProductModalBtn.addEventListener("click", () => productModal.close());
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) productModal.close();
});

openCartBtn.addEventListener("click", openCartDrawer);
closeCartBtn.addEventListener("click", closeCartDrawer);
cartBackdrop.addEventListener("click", closeCartDrawer);

cartItemsEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-cart-action]");
  if (!btn) return;

  const action = btn.dataset.cartAction;
  const id = btn.dataset.id;
  const size = Number(btn.dataset.size);

  if (action === "inc") updateCartQty(id, size, 1);
  if (action === "dec") updateCartQty(id, size, -1);
  if (action === "remove") removeFromCart(id, size);
});

checkoutBtn.addEventListener("click", () => {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 5;
  const total = subtotal + shipping;

  checkoutSummaryEl.textContent = `Resumen simulado: ${totalQty} par(es) por un total de ${formatCurrency(total)} (${shipping === 0 ? "envío gratis incluido" : "incluye $5.00 de envío"}). Este flujo es únicamente una demostración educativa.`;

  state.cart = [];
  saveCart();
  renderCart();
  closeCartDrawer();
  checkoutModal.showModal();
});

closeCheckoutModalBtn.addEventListener("click", () => checkoutModal.close());
checkoutDoneBtn.addEventListener("click", () => checkoutModal.close());
checkoutModal.addEventListener("click", (event) => {
  if (event.target === checkoutModal) checkoutModal.close();
});

// Botones globales para abrir el asistente Chatling
document.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-open-chat]");
  if (openBtn) {
    if (checkoutModal.open) checkoutModal.close();
    openChatlingAssistant();
    return;
  }

  const promptBtn = event.target.closest("[data-chat-prompt]");
  if (promptBtn) {
    openChatlingAssistant(promptBtn.dataset.chatPrompt);
  }
});

// Escape cierra el carrito lateral
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) {
    closeCartDrawer();
  }
});

// Inicialización
renderCatalog();
renderCart();
