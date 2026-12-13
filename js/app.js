/**
 * OPTIC KART — Core Storefront Application (jQuery + Bootstrap 5)
 * Handles: Cart (localStorage), Catalog Filters/Search/Sort, Dynamic Product Slider,
 * Variant Swatches, Lens Options, Checkout & Thank You Receipt, WhatsApp Widget, Enquiries.
 */

(function ($) {
  "use strict";

  const CART_KEY = "optickart_cart_v1";
  const LAST_ORDER_KEY = "optickart_last_order_v1";

  // ===================== CART HELPERS (localStorage + window.name + URL hash) =====================
  function readWindowNameCart() {
    try {
      if (window.name && window.name.indexOf("__OPTICKART__") === 0) {
        const parsed = JSON.parse(window.name.slice("__OPTICKART__".length));
        if (parsed && Array.isArray(parsed.cart)) {
          return parsed.cart;
        }
      }
    } catch (e) {}
    return null;
  }

  function writeWindowNameCart(cart) {
    try {
      window.name = "__OPTICKART__" + JSON.stringify({ cart: cart, ts: Date.now() });
    } catch (e) {}
  }

  function readHashCart() {
    try {
      const hash = window.location.hash || "";
      const match = hash.match(/cart=([^&]+)/);
      if (match && match[1]) {
        const decoded = JSON.parse(decodeURIComponent(match[1]));
        if (Array.isArray(decoded)) {
          return decoded;
        }
      }
    } catch (e) {}
    return null;
  }

  function encodeCartForHash(cart) {
    try {
      return "#cart=" + encodeURIComponent(JSON.stringify(cart));
    } catch (e) {
      return "";
    }
  }

  // Hydrate cart once on page load from URL hash -> window.name -> localStorage
  (function hydrateCartOnLoad() {
    const hashCart = readHashCart();
    if (hashCart !== null) {
      writeWindowNameCart(hashCart);
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(hashCart));
      } catch (e) {}
      try {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (e) {}
      return;
    }

    const wnCart = readWindowNameCart();
    if (wnCart !== null) {
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(wnCart));
      } catch (e) {}
    }
  })();

  function getCart() {
    // 1. Prefer window.name on file:// because browsers isolate localStorage per HTML file
    if (window.location.protocol === "file:") {
      const wnCart = readWindowNameCart();
      if (wnCart !== null) return wnCart;
    }
    // 2. Try localStorage (standard for http/https)
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    // 3. Fallback to window.name
    const fallback = readWindowNameCart();
    return fallback !== null ? fallback : [];
  }

  function saveCart(cart) {
    writeWindowNameCart(cart);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
    updateCartUI();
  }

  function addToCart(item) {
    const cart = getCart();
    const key = `${item.id}__${item.variant}__${item.lensOption}`;
    const existing = cart.find(c => c.key === key);

    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push({
        key: key,
        id: item.id,
        sku: item.sku,
        name: item.name,
        price: item.price,
        image: item.image,
        variant: item.variant,
        lensOption: item.lensOption,
        qty: item.qty
      });
    }

    saveCart(cart);
    showToast(`<strong>${item.name}</strong> added to your cart.`);
  }

  function updateCartItemQty(key, delta) {
    let cart = getCart();
    const item = cart.find(c => c.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(c => c.key !== key);
    }
    saveCart(cart);
  }

  function removeCartItem(key) {
    const cart = getCart().filter(c => c.key !== key);
    saveCart(cart);
  }

  function getCartTotals(promoCode = "") {
    const cart = getCart();
    const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    let discount = 0;
    let appliedPromo = null;
    const code = (promoCode || "").trim().toUpperCase();
    if (code && STORE_CONFIG.promoCodes[code]) {
      appliedPromo = { code: code, ...STORE_CONFIG.promoCodes[code] };
      discount = Math.round((subtotal * appliedPromo.discountPercent) / 100);
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping =
      itemCount === 0
        ? 0
        : discountedSubtotal >= STORE_CONFIG.freeShippingThreshold
          ? 0
          : STORE_CONFIG.standardShippingFee;
    const total = discountedSubtotal + shipping;

    return { itemCount, subtotal, discount, appliedPromo, shipping, total };
  }

  // ===================== TOAST NOTIFICATION =====================
  function showToast(htmlMessage, type = "success") {
    let $container = $(".ok-toast-container");
    if (!$container.length) {
      $container = $('<div class="ok-toast-container"></div>').appendTo("body");
    }

    const icon =
      type === "success"
        ? '<i class="bi bi-check-circle-fill text-success me-2"></i>'
        : '<i class="bi bi-info-circle-fill text-warning me-2"></i>';

    const $toast = $(`
      <div class="toast align-items-center border-0 shadow-lg mb-2" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex bg-white rounded-3 border">
          <div class="toast-body d-flex align-items-center small">
            ${icon}
            <div>${htmlMessage}</div>
          </div>
          <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
      </div>
    `);

    $container.append($toast);
    const bsToast = new bootstrap.Toast($toast[0], { delay: 2600 });
    bsToast.show();
    $toast.on("hidden.bs.toast", function () {
      $(this).remove();
    });
  }

  // ===================== CART DRAWER UI =====================
  function updateCartUI() {
    const cart = getCart();
    const totals = getCartTotals();

    $(".js-cart-count").text(totals.itemCount);
    if (totals.itemCount > 0) {
      $(".js-cart-count").removeClass("d-none");
    } else {
      $(".js-cart-count").addClass("d-none");
    }

    // Free shipping progress
    const remaining = Math.max(0, STORE_CONFIG.freeShippingThreshold - totals.subtotal);
    const pct = Math.min(100, Math.round((totals.subtotal / STORE_CONFIG.freeShippingThreshold) * 100));
    const $shipBox = $("#cartShippingProgress");
    if ($shipBox.length) {
      if (totals.itemCount === 0) {
        $shipBox.html(`
          <div><i class="bi bi-truck me-1"></i> Free nationwide delivery on orders over <strong>${formatPKR(STORE_CONFIG.freeShippingThreshold)}</strong></div>
          <div class="progress"><div class="progress-bar" style="width: 0%"></div></div>
        `);
      } else if (remaining > 0) {
        $shipBox.html(`
          <div>Add <strong>${formatPKR(remaining)}</strong> more for <strong>FREE Delivery</strong>!</div>
          <div class="progress"><div class="progress-bar" style="width: ${pct}%"></div></div>
        `);
      } else {
        $shipBox.html(`
          <div class="fw-semibold text-success"><i class="bi bi-check2-circle me-1"></i> Yay! You've unlocked <strong>FREE Nationwide Delivery</strong>!</div>
          <div class="progress"><div class="progress-bar bg-success" style="width: 100%"></div></div>
        `);
      }
    }

    const $body = $("#cartDrawerBody");
    const $footer = $("#cartDrawerFooter");
    if (!$body.length) return;

    if (cart.length === 0) {
      $body.html(`
        <div class="text-center py-5">
          <div class="mb-3 text-muted" style="font-size: 3rem;"><i class="bi bi-bag"></i></div>
          <h6 class="fw-bold">Your Vision Kart is empty</h6>
          <p class="text-muted small mb-4">Explore our UV400 sunglasses, optical frames, and authentic contact lenses.</p>
          <a href="index.html#shop" class="btn btn-ok-primary btn-sm" data-bs-dismiss="offcanvas">Start Shopping</a>
        </div>
      `);
      $footer.addClass("d-none");
    } else {
      let html = "";
      cart.forEach(item => {
        html += `
          <div class="ok-cart-item">
            <a href="product.html?id=${encodeURIComponent(item.id)}">
              <img src="${item.image}" alt="${item.name}">
            </a>
            <div class="flex-grow-1">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <a href="product.html?id=${encodeURIComponent(item.id)}" class="fw-bold small text-dark lh-sm">${item.name}</a>
                <button class="btn btn-link btn-sm p-0 text-muted js-cart-remove" data-key="${item.key}" title="Remove">
                  <i class="bi bi-trash3"></i>
                </button>
              </div>
              <div class="text-muted" style="font-size: 0.75rem;">
                ${item.variant}${item.lensOption ? " &middot; " + item.lensOption : ""}
              </div>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <div class="ok-qty-box" style="transform: scale(0.88); transform-origin: left;">
                  <button type="button" class="js-cart-dec" data-key="${item.key}">−</button>
                  <input type="text" value="${item.qty}" readonly aria-label="Quantity">
                  <button type="button" class="js-cart-inc" data-key="${item.key}">+</button>
                </div>
                <span class="fw-bold text-ok-primary small">${formatPKR(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      });
      $body.html(html);
      $footer.removeClass("d-none");
      $("#cartSubtotal").text(formatPKR(totals.subtotal));
      $("#cartShipping").text(totals.shipping === 0 ? "FREE" : formatPKR(totals.shipping));
      $("#cartGrandTotal").text(formatPKR(totals.total));
      $('#cartDrawerFooter a[href^="checkout.html"]').attr("href", "checkout.html" + encodeCartForHash(cart));
    }
  }

  // ===================== PRODUCT CARD RENDERER =====================
  function buildProductCardHTML(p) {
    const discountPct =
      p.compareAtPrice && p.compareAtPrice > p.price
        ? Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)
        : 0;

    let swatchesHTML = "";
    if (p.images && p.images.length > 1) {
      const dots = p.images
        .map(img => `<span class="ok-swatch-dot" style="background:${img.hex}" title="${img.colorName}"></span>`)
        .join("");
      swatchesHTML = `
        <div class="ok-swatch-row">
          ${dots}
          <span class="small text-muted ms-1" style="font-size:0.74rem;">${p.images.length} ${p.category === "lenses" ? "Shades" : "Colors"}</span>
        </div>
      `;
    } else if (p.lensShades && p.lensShades.length) {
      swatchesHTML = `
        <div class="ok-swatch-row">
          <span class="badge bg-ok-soft text-ok-primary fw-semibold" style="font-size:0.7rem;">${p.lensShades.length} Shades Available</span>
        </div>
      `;
    } else {
      swatchesHTML = `
        <div class="ok-swatch-row">
          <span class="ok-swatch-dot" style="background:${p.images[0].hex}"></span>
          <span class="small text-muted" style="font-size:0.74rem;">${p.images[0].colorName}</span>
        </div>
      `;
    }

    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <div class="ok-product-card">
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="ok-product-media d-block">
            <img src="${p.images[0].src}" alt="${p.name}" loading="lazy">
            ${p.badge ? `<span class="ok-product-badge">${p.badge}</span>` : ""}
            ${discountPct > 0 ? `<span class="ok-discount-badge">-${discountPct}%</span>` : ""}
          </a>
          <div class="ok-product-body">
            <div class="d-flex justify-content-between align-items-center">
              <span class="ok-product-cat">${p.categoryLabel}</span>
              <span class="small text-warning fw-semibold" style="font-size:0.76rem;">
                <i class="bi bi-star-fill"></i> ${p.rating}
              </span>
            </div>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="ok-product-title text-decoration-none">${p.name}</a>
            <p class="small text-muted mb-2" style="font-size:0.8rem; line-height:1.45;">
              ${p.shortDescription.substring(0, 78)}${p.shortDescription.length > 78 ? "…" : ""}
            </p>
            ${swatchesHTML}
            <div class="d-flex align-items-baseline justify-content-between">
              <div>
                <span class="ok-price-now">${formatPKR(p.price)}</span>
                ${p.compareAtPrice ? `<span class="ok-price-old">${formatPKR(p.compareAtPrice)}</span>` : ""}
              </div>
              <span class="text-success fw-semibold" style="font-size:0.72rem;"><i class="bi bi-dot"></i>${p.stockStatus}</span>
            </div>
            <div class="ok-card-actions">
              <button type="button" class="btn btn-ok-primary btn-sm flex-grow-1 js-quick-add" data-id="${p.id}">
                <i class="bi bi-bag-plus me-1"></i> Add to Cart
              </button>
              <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-ok-outline btn-sm px-3" title="View Product Details">
                <i class="bi bi-eye"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ===================== HOMEPAGE CATALOG ENGINE =====================
  function initHomeCatalog() {
    const $grid = $("#productGrid");
    if (!$grid.length) return;

    let activeCategory = "all";
    let searchQuery = "";
    let sortMode = "featured";

    // Check URL hash or query param ?cat=
    const urlParams = new URLSearchParams(window.location.search);
    const paramCat = urlParams.get("cat");
    if (paramCat && ["sunglasses", "optical", "lenses"].includes(paramCat)) {
      activeCategory = paramCat;
      $(".js-cat-filter").removeClass("active");
      $(`.js-cat-filter[data-category="${paramCat}"]`).addClass("active");
    }

    function renderCatalog() {
      let list = PRODUCTS.slice();

      if (activeCategory !== "all") {
        list = list.filter(p => p.category === activeCategory);
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        list = list.filter(
          p =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q)
        );
      }

      if (sortMode === "price-asc") {
        list.sort((a, b) => a.price - b.price);
      } else if (sortMode === "price-desc") {
        list.sort((a, b) => b.price - a.price);
      } else if (sortMode === "rating") {
        list.sort((a, b) => b.rating - a.rating);
      }

      $("#catalogResultCount").text(`Showing ${list.length} of ${PRODUCTS.length} products`);

      if (list.length === 0) {
        $grid.html(`
          <div class="col-12 text-center py-5">
            <i class="bi bi-search fs-1 text-muted d-block mb-2"></i>
            <h5 class="fw-bold">No matching eyewear found</h5>
            <p class="text-muted small">Try clearing your search or switching categories.</p>
            <button type="button" class="btn btn-ok-outline btn-sm" id="resetCatalogBtn">Show All Products</button>
          </div>
        `);
        return;
      }

      $grid.html(list.map(buildProductCardHTML).join(""));
    }

    $(document).on("click", ".js-cat-filter", function () {
      activeCategory = $(this).data("category");
      $(".js-cat-filter").removeClass("active");
      $(`.js-cat-filter[data-category="${activeCategory}"]`).addClass("active");
      renderCatalog();
    });

    $(document).on("click", ".js-jump-category", function (e) {
      const cat = $(this).data("category");
      if (cat && $("#shop").length) {
        e.preventDefault();
        activeCategory = cat;
        $(".js-cat-filter").removeClass("active");
        $(`.js-cat-filter[data-category="${cat}"]`).addClass("active");
        renderCatalog();
        $("html, body").animate({ scrollTop: $("#shop").offset().top - 85 }, 400);
      }
    });

    $("#catalogSearch").on("input", function () {
      searchQuery = $(this).val();
      renderCatalog();
    });

    $("#catalogSort").on("change", function () {
      sortMode = $(this).val();
      renderCatalog();
    });

    $(document).on("click", "#resetCatalogBtn", function () {
      activeCategory = "all";
      searchQuery = "";
      sortMode = "featured";
      $("#catalogSearch").val("");
      $("#catalogSort").val("featured");
      $(".js-cat-filter").removeClass("active");
      $('.js-cat-filter[data-category="all"]').addClass("active");
      renderCatalog();
    });

    renderCatalog();
  }

  // ===================== DYNAMIC PRODUCT PAGE ENGINE =====================
  function initProductPage() {
    if (!$("#productDetailRoot").length) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const product = getProductById(productId);

    // Update page title & SEO meta
    document.title = `${product.name} | Optic Kart — The Vision Kart`;
    $("#breadcrumbCategory").text(product.categoryLabel).attr("href", `index.html?cat=${product.category}#shop`);
    $("#breadcrumbProduct").text(product.name);

    let selectedImageIdx = 0;
    let selectedLensIdx = 0;
    let selectedShadeText = product.lensShades ? product.lensShades[0] : product.images[0].colorName;
    const lensOptions = LENS_UPGRADES[product.category] || LENS_UPGRADES.sunglasses;

    // 1. Build Multi-Image Slider
    const slidesHTML = product.images
      .map(
        (img, idx) => `
      <div class="carousel-item ${idx === 0 ? "active" : ""}">
        <img src="${img.src}" class="d-block w-100 js-zoom-img" alt="${product.name} - ${img.colorName}" data-src="${img.src}" data-caption="${product.name} (${img.colorName})">
      </div>
    `
      )
      .join("");

    const controlsHTML =
      product.images.length > 1
        ? `
      <button class="carousel-control-prev" type="button" data-bs-target="#productGalleryCarousel" data-bs-slide="prev">
        <span class="bg-dark bg-opacity-50 rounded-circle p-2 d-inline-flex"><span class="carousel-control-prev-icon" aria-hidden="true"></span></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#productGalleryCarousel" data-bs-slide="next">
        <span class="bg-dark bg-opacity-50 rounded-circle p-2 d-inline-flex"><span class="carousel-control-next-icon" aria-hidden="true"></span></span>
        <span class="visually-hidden">Next</span>
      </button>
    `
        : "";

    const thumbsHTML =
      product.images.length > 1
        ? product.images
            .map(
              (img, idx) => `
          <button type="button" class="ok-thumb-btn ${idx === 0 ? "active" : ""}" data-slide-index="${idx}" title="${img.colorName}">
            <img src="${img.src}" alt="${img.colorName}">
          </button>
        `
            )
            .join("")
        : "";

    $("#productGalleryCarousel .carousel-inner").html(slidesHTML);
    if (controlsHTML) {
      $("#productGalleryCarousel").append(controlsHTML);
    }
    $("#productThumbStrip").html(thumbsHTML);
    $("#galleryCounter").text(`1 / ${product.images.length}`);
    if (product.images.length <= 1) {
      $("#galleryCounter").hide();
    }

    // 2. Populate Product Meta & Pricing
    $("#pdBadge").text(product.badge || product.categoryLabel);
    $("#pdSku").text(`SKU: ${product.sku}`);
    $("#pdTitle").text(product.name);
    $("#pdRating").html(`<i class="bi bi-star-fill text-warning"></i> <strong>${product.rating}</strong> <span class="text-muted small">(Sample store rating)</span>`);
    $("#pdStock").html(`<i class="bi bi-check-circle-fill text-success me-1"></i> ${product.stockStatus} (${product.stockCount} available)`);
    $("#pdShortDesc").text(product.shortDescription);

    function refreshDisplayedPrice() {
      const extra = lensOptions[selectedLensIdx] ? lensOptions[selectedLensIdx].extraPrice : 0;
      const finalUnitPrice = product.price + extra;
      $("#pdPrice").text(formatPKR(finalUnitPrice));
      if (product.compareAtPrice && product.compareAtPrice > product.price) {
        const comp = product.compareAtPrice + extra;
        const pct = Math.round(((comp - finalUnitPrice) / comp) * 100);
        $("#pdComparePrice").text(formatPKR(comp)).show();
        $("#pdSaveBadge").text(`Save ${pct}%`).show();
      } else {
        $("#pdComparePrice, #pdSaveBadge").hide();
      }
      updateWhatsAppDirectLink(finalUnitPrice);
    }

    // 3. Variant / Color / Shade Selector
    const $variantContainer = $("#pdVariantOptions");
    if (product.images.length > 1) {
      $("#pdVariantLabel").text(product.category === "lenses" ? "Select Shade:" : "Select Frame Color:");
      $("#pdSelectedVariantName").text(product.images[0].colorName);
      $variantContainer.html(
        product.images
          .map(
            (img, idx) => `
          <button type="button" class="ok-variant-pill ${idx === 0 ? "active" : ""}" data-slide-index="${idx}">
            <span class="ok-swatch-dot" style="background:${img.hex}"></span>
            <span>${img.colorName}</span>
          </button>
        `
          )
          .join("")
      );
    } else if (product.lensShades && product.lensShades.length) {
      $("#pdVariantLabel").text("Select Shade / Pack:");
      $("#pdSelectedVariantName").text(product.lensShades[0]);
      $variantContainer.html(
        product.lensShades
          .map(
            (shade, idx) => `
          <button type="button" class="ok-variant-pill ${idx === 0 ? "active" : ""}" data-shade-name="${shade}">
            <span>${shade}</span>
          </button>
        `
          )
          .join("")
      );
    } else {
      $("#pdVariantLabel").text("Color Edition:");
      $("#pdSelectedVariantName").text(product.images[0].colorName);
      $variantContainer.html(`
        <span class="ok-variant-pill active">
          <span class="ok-swatch-dot" style="background:${product.images[0].hex}"></span>
          <span>${product.images[0].colorName}</span>
        </span>
      `);
    }

    // 4. Lens / Power Upgrade Options
    const $lensSelect = $("#pdLensOption");
    $lensSelect.html(
      lensOptions
        .map((opt, idx) => `<option value="${idx}">${opt.label}</option>`)
        .join("")
    );

    if (product.category === "sunglasses") {
      $("#pdLensOptionGroup").find("label").text("Lens Configuration:");
    } else if (product.category === "optical") {
      $("#pdLensOptionGroup").find("label").text("Choose Lens Package:");
    } else {
      $("#pdLensOptionGroup").find("label").text("Choose Power Option:");
    }

    $lensSelect.on("change", function () {
      selectedLensIdx = parseInt($(this).val(), 10) || 0;
      refreshDisplayedPrice();
    });

    // 5. Sync Carousel <-> Thumbnails <-> Color Swatches
    const carouselEl = document.getElementById("productGalleryCarousel");
    const bsCarousel = new bootstrap.Carousel(carouselEl, { interval: false, wrap: true });

    function selectSlide(idx) {
      selectedImageIdx = idx;
      selectedShadeText = product.images[idx].colorName;
      bsCarousel.to(idx);
      $("#productThumbStrip .ok-thumb-btn").removeClass("active").eq(idx).addClass("active");
      $("#pdVariantOptions .ok-variant-pill").removeClass("active").eq(idx).addClass("active");
      $("#pdSelectedVariantName").text(selectedShadeText);
      $("#galleryCounter").text(`${idx + 1} / ${product.images.length}`);
      refreshDisplayedPrice();
    }

    $(carouselEl).on("slid.bs.carousel", function (e) {
      const idx = e.to;
      selectedImageIdx = idx;
      selectedShadeText = product.images[idx].colorName;
      $("#productThumbStrip .ok-thumb-btn").removeClass("active").eq(idx).addClass("active");
      if (product.images.length > 1) {
        $("#pdVariantOptions .ok-variant-pill").removeClass("active").eq(idx).addClass("active");
        $("#pdSelectedVariantName").text(selectedShadeText);
      }
      $("#galleryCounter").text(`${idx + 1} / ${product.images.length}`);
      refreshDisplayedPrice();
    });

    $("#productThumbStrip").on("click", ".ok-thumb-btn", function () {
      selectSlide(parseInt($(this).data("slide-index"), 10));
    });

    $("#pdVariantOptions").on("click", ".ok-variant-pill", function () {
      if ($(this).data("slide-index") !== undefined) {
        selectSlide(parseInt($(this).data("slide-index"), 10));
      } else if ($(this).data("shade-name")) {
        selectedShadeText = $(this).data("shade-name");
        $("#pdVariantOptions .ok-variant-pill").removeClass("active");
        $(this).addClass("active");
        $("#pdSelectedVariantName").text(selectedShadeText);
        refreshDisplayedPrice();
      }
    });

    // Zoom modal
    $(document).on("click", ".js-zoom-img", function () {
      $("#zoomModalImg").attr("src", $(this).data("src"));
      $("#zoomModalCaption").text($(this).data("caption"));
      new bootstrap.Modal(document.getElementById("imageZoomModal")).show();
    });

    // 6. Quantity Controls
    $("#pdQtyDec").on("click", function () {
      const val = Math.max(1, parseInt($("#pdQtyInput").val(), 10) - 1);
      $("#pdQtyInput").val(val);
    });
    $("#pdQtyInc").on("click", function () {
      const val = Math.min(10, parseInt($("#pdQtyInput").val(), 10) + 1);
      $("#pdQtyInput").val(val);
    });

    // 7. Add to Cart & Buy Now
    function buildSelectedCartItem() {
      const opt = lensOptions[selectedLensIdx] || lensOptions[0];
      const qty = Math.max(1, parseInt($("#pdQtyInput").val(), 10) || 1);
      return {
        id: product.id,
        sku: product.sku,
        name: product.name,
        price: product.price + opt.extraPrice,
        image: product.images[selectedImageIdx].src,
        variant: selectedShadeText,
        lensOption: opt.id === "standard-uv" ? "" : opt.label.split(" (")[0],
        qty: qty
      };
    }

    $("#pdAddToCartBtn").on("click", function () {
      addToCart(buildSelectedCartItem());
      const offcanvasEl = document.getElementById("cartOffcanvas");
      if (offcanvasEl) {
        bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).show();
      }
    });

    $("#pdBuyNowBtn").on("click", function () {
      addToCart(buildSelectedCartItem());
      const cart = getCart();
      window.location.href = "checkout.html" + encodeCartForHash(cart);
    });

    function updateWhatsAppDirectLink(unitPrice) {
      const opt = lensOptions[selectedLensIdx] ? lensOptions[selectedLensIdx].label : "";
      const msg = `Assalam-o-Alaikum Optic Kart! I'm interested in:\n• Product: ${product.name} (${product.sku})\n• Color/Shade: ${selectedShadeText}\n• Option: ${opt}\n• Price: ${formatPKR(unitPrice)}\nPlease guide me.`;
      $("#pdWhatsAppBtn").attr(
        "href",
        `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`
      );
    }

    // 8. Description, Highlights & Specs Tabs
    $("#pdFullDescription").text(product.description);
    $("#pdHighlightsList").html(
      product.highlights.map(h => `<li class="mb-2"><i class="bi bi-check2-circle text-ok-primary me-2"></i>${h}</li>`).join("")
    );

    const specRows = Object.entries(product.specs)
      .map(
        ([k, v]) => `
      <tr>
        <th class="w-35 text-muted fw-semibold bg-light">${k}</th>
        <td>${v}</td>
      </tr>
    `
      )
      .join("");
    $("#pdSpecsTable").html(specRows);

    refreshDisplayedPrice();

    // 9. Related Products
    let related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
    if (related.length < 4) {
      related = related.concat(PRODUCTS.filter(p => p.category !== product.category && p.id !== product.id));
    }
    $("#relatedProductsGrid").html(related.slice(0, 4).map(buildProductCardHTML).join(""));
  }

  // ===================== CHECKOUT & THANK YOU ENGINE =====================
  function initCheckoutPage() {
    if (!$("#checkoutForm").length) return;

    let appliedCode = "";

    function renderCheckoutSummary() {
      const cart = getCart();
      const totals = getCartTotals(appliedCode);

      if (cart.length === 0) {
        $("#checkoutMainRow").addClass("d-none");
        $("#checkoutEmptyState").removeClass("d-none");
        return;
      }

      $("#checkoutEmptyState").addClass("d-none");
      $("#checkoutMainRow").removeClass("d-none");

      const itemsHtml = cart
        .map(
          item => `
        <div class="d-flex align-items-center gap-3 py-2 border-bottom">
          <img src="${item.image}" alt="${item.name}" style="width:58px;height:58px;object-fit:cover;border-radius:8px;border:1px solid #e2e8e4;">
          <div class="flex-grow-1">
            <div class="fw-bold small lh-sm">${item.name}</div>
            <div class="text-muted" style="font-size:0.75rem;">${item.variant}${item.lensOption ? " · " + item.lensOption : ""} &times; ${item.qty}</div>
          </div>
          <div class="fw-bold small text-ok-primary">${formatPKR(item.price * item.qty)}</div>
        </div>
      `
        )
        .join("");

      $("#coSummaryItems").html(itemsHtml);
      $("#coSubtotal").text(formatPKR(totals.subtotal));
      $("#coShipping").text(totals.shipping === 0 ? "FREE" : formatPKR(totals.shipping));

      if (totals.discount > 0 && totals.appliedPromo) {
        $("#coDiscountRow").removeClass("d-none");
        $("#coDiscountLabel").text(`Promo (${totals.appliedPromo.code})`);
        $("#coDiscount").text(`-${formatPKR(totals.discount)}`);
      } else {
        $("#coDiscountRow").addClass("d-none");
      }

      $("#coGrandTotal").text(formatPKR(totals.total));
    }

    // Payment method toggle
    $('input[name="paymentMethod"]').on("change", function () {
      $(".ok-payment-option").removeClass("active");
      $(this).closest(".ok-payment-option").addClass("active");
      if ($(this).val() === "Sandbox Card") {
        $("#sandboxNoticeBox").removeClass("d-none");
      } else {
        $("#sandboxNoticeBox").addClass("d-none");
      }
    });

    // Promo code apply
    $("#applyPromoBtn").on("click", function () {
      const code = $("#promoCodeInput").val().trim().toUpperCase();
      if (!code) return;
      if (STORE_CONFIG.promoCodes[code]) {
        appliedCode = code;
        $("#promoFeedback")
          .removeClass("text-danger")
          .addClass("text-success")
          .text(`Applied: ${STORE_CONFIG.promoCodes[code].label}!`);
        renderCheckoutSummary();
      } else {
        appliedCode = "";
        $("#promoFeedback")
          .removeClass("text-success")
          .addClass("text-danger")
          .text("Invalid code. Try OPTIC10 or VISION15.");
        renderCheckoutSummary();
      }
    });

    // Submit Order -> Simulated Confirmation + Thank You Screen
    $("#checkoutForm").on("submit", function (e) {
      e.preventDefault();
      const form = this;
      if (!form.checkValidity()) {
        e.stopPropagation();
        $(form).addClass("was-validated");
        showToast("Please complete all required delivery details.", "warning");
        return;
      }

      const cart = getCart();
      if (cart.length === 0) return;

      const totals = getCartTotals(appliedCode);
      const orderId = "OK-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
      const order = {
        orderId: orderId,
        date: new Date().toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" }),
        customer: {
          name: $("#coFullName").val().trim(),
          phone: $("#coPhone").val().trim(),
          email: $("#coEmail").val().trim(),
          city: $("#coCity").val(),
          address: $("#coAddress").val().trim(),
          notes: $("#coNotes").val().trim()
        },
        paymentMethod: $('input[name="paymentMethod"]:checked').val(),
        items: cart,
        totals: totals
      };

      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
      saveCart([]); // clear cart

      // Populate Thank You UI
      $("#tyOrderId").text(order.orderId);
      $("#tyCustomerName").text(order.customer.name);
      $("#tyDeliveryInfo").html(`
        <strong>${order.customer.name}</strong> (${order.customer.phone})<br>
        ${order.customer.address}, ${order.customer.city}<br>
        <span class="text-muted">Payment: ${order.paymentMethod}</span>
      `);
      $("#tyOrderItems").html(
        order.items
          .map(
            i => `
          <div class="d-flex justify-content-between py-2 border-bottom small">
            <div>
              <strong>${i.name}</strong> &times; ${i.qty}
              <div class="text-muted" style="font-size:0.76rem;">${i.variant}${i.lensOption ? " · " + i.lensOption : ""}</div>
            </div>
            <div class="fw-bold">${formatPKR(i.price * i.qty)}</div>
          </div>
        `
          )
          .join("")
      );
      $("#tyTotalPaid").text(formatPKR(order.totals.total));

      // WhatsApp Order Confirmation Button
      const waSummary =
        `Assalam-o-Alaikum Optic Kart! I just placed a simulated order:\n` +
        `Order ID: ${order.orderId}\n` +
        `Name: ${order.customer.name}\n` +
        `City: ${order.customer.city}\n` +
        `Items: ${order.items.map(i => `${i.name} (${i.variant}) x${i.qty}`).join(", ")}\n` +
        `Total: ${formatPKR(order.totals.total)}`;
      $("#tyWhatsAppConfirm").attr(
        "href",
        `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waSummary)}`
      );

      // Show Thank You view smoothly
      $("#checkoutMainRow, #checkoutHeader").addClass("d-none");
      $("#thankYouSection").removeClass("d-none");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderCheckoutSummary();
  }

  // ===================== WHATSAPP CHAT WIDGET =====================
  function injectWhatsAppWidget() {
    if ($(".ok-wa-widget").length) return;

    const widgetHTML = `
      <div class="ok-wa-widget" aria-label="WhatsApp Support Widget">
        <div class="ok-wa-popup" id="okWaPopup">
          <div class="ok-wa-header">
            <div class="d-flex align-items-center gap-2">
              <img src="img/logo.jpg" alt="Optic Kart" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid #c8a96a;">
              <div>
                <div class="fw-bold small lh-1">Optic Kart Support</div>
                <div style="font-size:0.72rem; opacity:0.85;"><i class="bi bi-circle-fill text-success me-1" style="font-size:0.5rem;"></i>Typically replies in minutes</div>
              </div>
            </div>
            <button type="button" class="btn-close btn-close-white btn-sm" id="okWaClose" aria-label="Close chat"></button>
          </div>
          <div class="ok-wa-body">
            <div class="ok-wa-bubble">
              Assalam-o-Alaikum! Welcome to <strong>Optic Kart</strong> 👋<br>
              Need help choosing a frame, lens shade, or prescription power? Chat with us on WhatsApp (<strong>${STORE_CONFIG.phoneDisplay}</strong>).
            </div>
            <div class="ok-wa-quick">
              <button type="button" class="js-wa-quick" data-msg="Hi Optic Kart! I need help choosing an optical frame for my face shape.">Frame Advice</button>
              <button type="button" class="js-wa-quick" data-msg="Hi Optic Kart! What are the prescription / blue-cut lens charges?">Blue-Cut Lenses</button>
              <button type="button" class="js-wa-quick" data-msg="Hi Optic Kart! Please share available contact lens shades & prices.">Contact Lenses</button>
              <button type="button" class="js-wa-quick" data-msg="Hi Optic Kart! I want to check delivery time to my city.">Delivery Info</button>
            </div>
          </div>
          <form class="ok-wa-footer" id="okWaForm">
            <input type="text" class="form-control form-control-sm" id="okWaInput" placeholder="Type your message..." autocomplete="off">
            <button type="submit" class="btn btn-success btn-sm rounded-circle px-2" title="Send on WhatsApp">
              <i class="bi bi-send-fill"></i>
            </button>
          </form>
        </div>
        <button type="button" class="ok-wa-fab" id="okWaToggle" title="Chat on WhatsApp (${STORE_CONFIG.phoneDisplay})">
          <i class="bi bi-whatsapp"></i>
          <span class="ok-wa-pulse"></span>
        </button>
      </div>
    `;

    $("body").append(widgetHTML);

    $("#okWaToggle").on("click", function () {
      $("#okWaPopup").fadeToggle(180);
    });

    $("#okWaClose").on("click", function () {
      $("#okWaPopup").fadeOut(150);
    });

    function openWhatsApp(text) {
      const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }

    $(document).on("click", ".js-wa-quick", function () {
      openWhatsApp($(this).data("msg"));
    });

    $("#okWaForm").on("submit", function (e) {
      e.preventDefault();
      const text = $("#okWaInput").val().trim() || "Assalam-o-Alaikum Optic Kart! I have a question about your eyewear.";
      $("#okWaInput").val("");
      openWhatsApp(text);
    });
  }

  // ===================== GLOBAL EVENT BINDINGS =====================
  $(function () {
    // Navbar shadow on scroll
    $(window).on("scroll", function () {
      if ($(window).scrollTop() > 20) {
        $(".ok-navbar").addClass("scrolled");
      } else {
        $(".ok-navbar").removeClass("scrolled");
      }
    });

    // Ensure all links to checkout.html carry cart hash too (extra safety on file://)
    $(document).on("click", 'a[href="checkout.html"]', function (e) {
      const cart = getCart();
      if (cart.length > 0) {
        e.preventDefault();
        window.location.href = "checkout.html" + encodeCartForHash(cart);
      }
    });

    // Quick Add to Cart from any product card
    $(document).on("click", ".js-quick-add", function () {
      const id = $(this).data("id");
      const product = getProductById(id);
      const defaultOpt = (LENS_UPGRADES[product.category] || LENS_UPGRADES.sunglasses)[0];
      addToCart({
        id: product.id,
        sku: product.sku,
        name: product.name,
        price: product.price,
        image: product.images[0].src,
        variant: product.lensShades ? product.lensShades[0] : product.images[0].colorName,
        lensOption: defaultOpt.id === "standard-uv" ? "" : defaultOpt.label.split(" (")[0],
        qty: 1
      });
    });

    // Cart Drawer item controls
    $(document).on("click", ".js-cart-inc", function () {
      updateCartItemQty($(this).data("key"), 1);
    });
    $(document).on("click", ".js-cart-dec", function () {
      updateCartItemQty($(this).data("key"), -1);
    });
    $(document).on("click", ".js-cart-remove", function () {
      removeCartItem($(this).data("key"));
    });

    // Contact / Enquiry Form (on about.html or homepage)
    $("#enquiryForm").on("submit", function (e) {
      e.preventDefault();
      if (!this.checkValidity()) {
        e.stopPropagation();
        $(this).addClass("was-validated");
        return;
      }
      const name = $("#enqName").val().trim();
      $(this).removeClass("was-validated")[0].reset();
      $("#enquirySuccess")
        .removeClass("d-none")
        .html(
          `<i class="bi bi-check-circle-fill me-2"></i> Thank you, <strong>${name}</strong>! Your enquiry has been logged (simulated demo). For instant support, message us on WhatsApp at <strong>${STORE_CONFIG.phoneDisplay}</strong>.`
        );
      showToast("Enquiry submitted successfully!");
    });

    // Newsletter form
    $("#newsletterForm").on("submit", function (e) {
      e.preventDefault();
      const email = $(this).find('input[type="email"]').val().trim();
      if (!email) return;
      $(this)[0].reset();
      showToast(`Subscribed! Use code <strong>OPTIC10</strong> at checkout for 10% off.`);
    });

    // Initialize shared & page-specific modules
    updateCartUI();
    injectWhatsAppWidget();
    initHomeCatalog();
    initProductPage();
    initCheckoutPage();
  });
})(jQuery);

