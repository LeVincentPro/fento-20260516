const productData = [
  {
    name: "Short Sleeve T-Shirt",
    category: "Apparel",
    file: "assets/products/short-sleeve-tshirt.png",
    kind: "apparel",
    accent: "#938efd",
    colors: ["#f5f4eb", "#222228", "#938efd", "#9fc6bb"],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    description: "A clean creator merch staple for drops, bundles, and always-on storefronts."
  },
  {
    name: "Long Sleeve T-Shirt",
    category: "Apparel",
    file: "assets/products/long-sleeve-tshirt.png",
    kind: "apparel",
    accent: "#8da9c4",
    colors: ["#ffffff", "#4d4d4d", "#8da9c4"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A seasonless layer with room for subtle branding, sleeve graphics, and capsule colors."
  },
  {
    name: "Oversized T-Shirt",
    category: "Apparel",
    file: "assets/products/oversized-tshirt.png",
    kind: "apparel",
    accent: "#b7a9ff",
    colors: ["#f5f4eb", "#2b2b32", "#d8d2ff"],
    sizes: ["S", "M", "L", "XL"],
    description: "A relaxed fit product direction for premium streetwear and creator-led collections."
  },
  {
    name: "Crewneck Sweatshirt",
    category: "Apparel",
    file: "assets/products/crewneck-sweatshirt.png",
    kind: "apparel",
    accent: "#a7c7b9",
    colors: ["#e8e3d2", "#4d4d4d", "#a7c7b9"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A soft midweight classic for seasonal drops, community merch, and premium basics."
  },
  {
    name: "Pullover Hoodie",
    category: "Apparel",
    file: "assets/products/hoodie.png",
    kind: "apparel",
    accent: "#938efd",
    colors: ["#222228", "#938efd", "#f5f4eb"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A high-demand merch piece with broad branding space and strong gifting appeal."
  },
  {
    name: "Zip-Up Hoodie",
    category: "Apparel",
    file: "assets/products/zip-up-hoodie.png",
    kind: "apparel",
    accent: "#7f79ef",
    colors: ["#4d4d4d", "#938efd", "#c8c4ff"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A more versatile layer for product lines that need comfort, motion, and daily wear."
  },
  {
    name: "Half-Zip Pullover",
    category: "Apparel",
    file: "assets/products/half-zip-pullover.png",
    kind: "apparel",
    accent: "#c7b39a",
    colors: ["#f5f4eb", "#c7b39a", "#4d4d4d"],
    sizes: ["S", "M", "L", "XL"],
    description: "A polished casual layer for brands moving into lifestyle and elevated basics."
  },
  {
    name: "Windbreaker Jacket",
    category: "Outerwear",
    file: "assets/products/windbreaker-jacket.png",
    kind: "apparel",
    accent: "#7bb7c9",
    colors: ["#7bb7c9", "#222228", "#f5f4eb"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    description: "A lightweight outerwear direction for active launches, events, and limited drops."
  },
  {
    name: "Track Pants",
    category: "Apparel",
    file: "assets/products/track-pants.png",
    kind: "apparel",
    accent: "#9d9a8d",
    colors: ["#4d4d4d", "#9d9a8d", "#938efd"],
    sizes: ["S", "M", "L", "XL"],
    description: "A flexible bottom category for coordinated sets and athleisure product expansion."
  },
  {
    name: "Casual Shorts",
    category: "Apparel",
    file: "assets/products/casual-shorts.png",
    kind: "apparel",
    accent: "#d7a58b",
    colors: ["#d7a58b", "#f5f4eb", "#222228"],
    sizes: ["S", "M", "L", "XL"],
    description: "A warm-weather basic for seasonal capsules, creator kits, and lifestyle bundles."
  },
  {
    name: "Baseball Cap",
    category: "Accessories",
    file: "assets/products/baseball-cap.png",
    kind: "headwear",
    accent: "#938efd",
    colors: ["#938efd", "#222228", "#f5f4eb"],
    sizes: ["OS"],
    description: "A compact accessory with strong logo visibility and easy bundling potential."
  },
  {
    name: "Bucket Hat",
    category: "Accessories",
    file: "assets/products/bucket-hat.png",
    kind: "headwear",
    accent: "#a7c7b9",
    colors: ["#a7c7b9", "#f5f4eb", "#4d4d4d"],
    sizes: ["S/M", "L/XL"],
    description: "A softer accessory direction for lifestyle drops, events, and seasonal storytelling."
  },
  {
    name: "Sticker Pack",
    category: "Accessories",
    file: "assets/products/sticker-pack.png",
    kind: "flat",
    accent: "#ffb6a3",
    colors: ["#ffb6a3", "#938efd", "#f5f4eb"],
    sizes: ["Pack"],
    description: "A low-friction add-on for bundles, packaging moments, and community identity."
  },
  {
    name: "Nipple Cover",
    category: "Lifestyle",
    file: "assets/products/nipple-cover.png",
    kind: "round",
    accent: "#d9b8a6",
    colors: ["#d9b8a6", "#c79486", "#f1d3c5"],
    sizes: ["S", "M", "L"],
    description: "A selected lifestyle product option for intimate apparel and care-led brands."
  },
  {
    name: "Yoga Pants",
    category: "Active",
    file: "assets/products/yoga-pants.png",
    kind: "apparel",
    accent: "#7a8f82",
    colors: ["#222228", "#7a8f82", "#938efd"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "An active category for wellness, studio, and creator commerce communities."
  },
  {
    name: "Sports Bra",
    category: "Active",
    file: "assets/products/sports-bra.png",
    kind: "apparel",
    accent: "#be8fb0",
    colors: ["#be8fb0", "#4d4d4d", "#f5f4eb"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A performance-adjacent product for wellness brands and audience-led apparel lines."
  },
  {
    name: "Plush Toy",
    category: "Lifestyle",
    file: "assets/products/plush-toy.png",
    kind: "round",
    accent: "#cbb7ff",
    colors: ["#cbb7ff", "#f5f4eb", "#938efd"],
    sizes: ["Mini", "Standard"],
    description: "A character-driven collectible direction for creators, fandoms, and giftable launches."
  },
  {
    name: "Blind Box",
    category: "Collectibles",
    file: "assets/products/blind-box.png",
    kind: "box",
    accent: "#938efd",
    colors: ["#938efd", "#f5f4eb", "#4d4d4d"],
    sizes: ["Series"],
    description: "A surprise-driven product format for collectible campaigns and limited product worlds."
  },
  {
    name: "Tote Bag",
    category: "Accessories",
    file: "assets/products/tote-bag.png",
    kind: "flat",
    accent: "#d5c49f",
    colors: ["#f5f4eb", "#d5c49f", "#222228"],
    sizes: ["OS"],
    description: "A practical canvas for brand graphics, creator statements, and launch bundles."
  },
  {
    name: "Backpack",
    category: "Accessories",
    file: "assets/products/backpack.png",
    kind: "flat",
    accent: "#71839b",
    colors: ["#71839b", "#222228", "#938efd"],
    sizes: ["OS"],
    description: "A functional lifestyle product for utility-focused drops and premium kit building."
  },
  {
    name: "Phone Case",
    category: "Tech",
    file: "assets/products/phone-case.png",
    kind: "flat",
    accent: "#938efd",
    colors: ["#938efd", "#222228", "#f5f4eb"],
    sizes: ["iPhone", "Android"],
    description: "A lightweight personalization category with fast visual iteration potential."
  },
  {
    name: "Laptop Sleeve",
    category: "Tech",
    file: "assets/products/laptop-sleeve.png",
    kind: "flat",
    accent: "#9fc6bb",
    colors: ["#9fc6bb", "#4d4d4d", "#f5f4eb"],
    sizes: ["13 in", "14 in", "16 in"],
    description: "A polished utility product for work-focused communities and brand ecosystems."
  },
  {
    name: "Stainless Steel Tumbler",
    category: "Drinkware",
    file: "assets/products/stainless-steel-tumbler.png",
    kind: "round",
    accent: "#b5b8c5",
    colors: ["#b5b8c5", "#222228", "#938efd"],
    sizes: ["16 oz", "20 oz"],
    description: "A durable everyday product for lifestyle brands, community gifts, and creator kits."
  },
  {
    name: "Ceramic Mug",
    category: "Drinkware",
    file: "assets/products/ceramic-mug.png",
    kind: "round",
    accent: "#e0d0b4",
    colors: ["#f5f4eb", "#e0d0b4", "#938efd"],
    sizes: ["11 oz", "15 oz"],
    description: "A familiar product format for home, office, creator merch, and branded rituals."
  },
  {
    name: "Socks",
    category: "Apparel",
    file: "assets/products/socks.png",
    kind: "apparel",
    accent: "#8db4d2",
    colors: ["#8db4d2", "#f5f4eb", "#222228"],
    sizes: ["S/M", "L/XL"],
    description: "A high-bundle accessory for apparel drops and coordinated product systems."
  },
  {
    name: "Jewelry Set",
    category: "Lifestyle",
    file: "assets/products/jewelry-set.png",
    kind: "round",
    accent: "#c4ac72",
    colors: ["#c4ac72", "#f5f4eb", "#938efd"],
    sizes: ["OS"],
    description: "A refined small-format category for personal brands and premium gift sets."
  },
  {
    name: "Pet Apparel",
    category: "Lifestyle",
    file: "assets/products/pet-apparel.png",
    kind: "apparel",
    accent: "#c79ea8",
    colors: ["#c79ea8", "#f5f4eb", "#4d4d4d"],
    sizes: ["XS", "S", "M", "L"],
    description: "A community-friendly lifestyle category for playful drops and audience engagement."
  },
  {
    name: "Keychain",
    category: "Accessories",
    file: "assets/products/keychain.png",
    kind: "round",
    accent: "#938efd",
    colors: ["#938efd", "#d8d2ff", "#4d4d4d"],
    sizes: ["OS"],
    description: "A small collectible add-on for packaging moments, events, and limited bundles."
  },
  {
    name: "Packaging Box",
    category: "Packaging",
    file: "assets/products/packaging-box.png",
    kind: "box",
    accent: "#b7a687",
    colors: ["#b7a687", "#f5f4eb", "#938efd"],
    sizes: ["Small", "Medium", "Large"],
    description: "A brand-defining packaging layer that makes fulfillment feel intentional."
  },
  {
    name: "Custom Gift Set",
    category: "Packaging",
    file: "assets/products/custom-gift-set.png",
    kind: "box",
    accent: "#938efd",
    colors: ["#938efd", "#a7c7b9", "#f5f4eb"],
    sizes: ["Curated"],
    description: "A bundled product format for campaigns, VIP customers, creators, and seasonal launches."
  }
];

const DISCORD_INVITE_URL = "https://discord.gg/fento";

const categoryGroups = {
  fashion: {
    label: "Fashion & Apparel",
    categories: ["Apparel", "Outerwear", "Active"]
  },
  accessories: {
    label: "Lifestyle & Accessories",
    categories: ["Accessories", "Tech", "Collectibles"]
  },
  beauty: {
    label: "Beauty & Personal Care",
    categories: ["Lifestyle", "Active"],
    products: ["Nipple Cover", "Sports Bra", "Yoga Pants", "Jewelry Set"]
  },
  home: {
    label: "Home & Everyday Goods",
    categories: ["Drinkware", "Packaging", "Lifestyle", "Tech"]
  },
  trending: {
    label: "Trending Products",
    products: ["Oversized T-Shirt", "Pullover Hoodie", "Blind Box", "Phone Case", "Plush Toy", "Stainless Steel Tumbler", "Baseball Cap", "Custom Gift Set"]
  }
};

const discoveryRows = [
  {
    title: "Trending Products",
    badge: "Trending",
    products: ["Oversized T-Shirt", "Pullover Hoodie", "Blind Box", "Phone Case", "Plush Toy", "Stainless Steel Tumbler", "Baseball Cap", "Custom Gift Set"]
  },
  {
    title: "Best Margins",
    badge: "High Margin",
    products: ["Sticker Pack", "Keychain", "Tote Bag", "Ceramic Mug", "Socks", "Laptop Sleeve", "Packaging Box", "Bucket Hat"]
  },
  {
    title: "New Arrivals",
    badge: "New",
    products: ["Half-Zip Pullover", "Windbreaker Jacket", "Yoga Pants", "Sports Bra", "Jewelry Set", "Pet Apparel", "Zip-Up Hoodie", "Nipple Cover", "Casual Shorts"]
  },
  {
    title: "Popular with Merchants",
    badge: "Best Seller",
    products: ["Short Sleeve T-Shirt", "Crewneck Sweatshirt", "Long Sleeve T-Shirt", "Backpack", "Track Pants", "Baseball Cap", "Tote Bag", "Pullover Hoodie"]
  }
];

const productPrices = {
  "Short Sleeve T-Shirt": "$9",
  "Long Sleeve T-Shirt": "$13",
  "Oversized T-Shirt": "$14",
  "Crewneck Sweatshirt": "$22",
  "Pullover Hoodie": "$26",
  "Zip-Up Hoodie": "$29",
  "Half-Zip Pullover": "$31",
  "Windbreaker Jacket": "$34",
  "Track Pants": "$24",
  "Casual Shorts": "$16",
  "Baseball Cap": "$8",
  "Bucket Hat": "$10",
  "Sticker Pack": "$3",
  "Nipple Cover": "$5",
  "Yoga Pants": "$18",
  "Sports Bra": "$15",
  "Plush Toy": "$12",
  "Blind Box": "$7",
  "Tote Bag": "$8",
  "Backpack": "$21",
  "Phone Case": "$6",
  "Laptop Sleeve": "$12",
  "Stainless Steel Tumbler": "$11",
  "Ceramic Mug": "$7",
  "Socks": "$5",
  "Jewelry Set": "$9",
  "Pet Apparel": "$10",
  "Keychain": "$4",
  "Packaging Box": "$2",
  "Custom Gift Set": "$18"
};

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initCommunityModal();
  initHeroReveal();
  initFeaturesDotGrid();
  initFeaturesVideoTabs();
  initHowWorks();
  initReveal();
  initFaq();
  initProductUniverseScroll();
  initScrollStack();
  initGrowthProductTilt();
  initProducts();
  initFrostForm();
});

function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-site-nav]");
  const hero = document.querySelector(".page-home [data-hero-reveal]");
  const current = getCurrentPage();

  document.querySelectorAll(".site-nav a, .footer-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("is-active");
    }
  });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".site-nav a, .site-nav button").forEach((item) => {
      item.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
    if (hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      const headerBottom = header.getBoundingClientRect().bottom;
      header.classList.toggle("is-over-dark", heroBottom > headerBottom + 8);
    }
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncHeader);
}

function initCommunityModal() {
  const triggers = document.querySelectorAll("[data-community-modal]");
  if (!triggers.length) return;

  const modal = document.createElement("div");
  modal.className = "community-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.setAttribute("aria-labelledby", "community-modal-title");
  modal.innerHTML = `
    <button class="community-modal-backdrop" type="button" aria-label="Close Discord invite" data-community-close></button>
    <div class="community-modal-card" role="document">
      <button class="community-modal-close" type="button" aria-label="Close Discord invite" data-community-close>×</button>
      <h2 id="community-modal-title">Join the Fento Discord</h2>
      <p>Connect with the Fento community, meet other creators, and follow product launch updates.</p>
      <a class="discord-link" href="${DISCORD_INVITE_URL}" target="_blank" rel="noopener noreferrer">${DISCORD_INVITE_URL}</a>
      <a class="button button-primary interactive-lift" href="${DISCORD_INVITE_URL}" target="_blank" rel="noopener noreferrer">Open Discord</a>
    </div>
  `;
  document.body.appendChild(modal);

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".community-modal-close")?.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", openModal);
  });

  modal.querySelectorAll("[data-community-close]").forEach((closer) => {
    closer.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function getCurrentPage() {
  const page = window.location.pathname.split("/").pop();
  return page || "index.html";
}

function initHeroReveal() {
  const hero = document.querySelector("[data-hero-reveal]");
  if (!hero) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (prefersReducedMotion.matches || !finePointer.matches) {
    hero.classList.add("is-static-reveal");
    return;
  }

  let heroRect = hero.getBoundingClientRect();

  const refreshHeroRect = () => {
    heroRect = hero.getBoundingClientRect();
  };

  const writePosition = (x, y) => {
    hero.style.setProperty("--reveal-x", `${x.toFixed(2)}%`);
    hero.style.setProperty("--reveal-y", `${y.toFixed(2)}%`);
  };

  const updateTarget = (event) => {
    const rect = heroRect;
    if (!rect.width || !rect.height) return;
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    writePosition(x, y);
  };

  hero.addEventListener("pointerenter", (event) => {
    refreshHeroRect();
    hero.classList.add("is-reveal-active");
    updateTarget(event);
  }, { passive: true });

  hero.addEventListener("pointermove", updateTarget, { passive: true });

  if ("onpointerrawupdate" in window) {
    hero.addEventListener("pointerrawupdate", updateTarget, { passive: true });
  }

  hero.addEventListener("pointerleave", (event) => {
    updateTarget(event);
    hero.classList.remove("is-reveal-active");
  }, { passive: true });

  window.addEventListener("resize", refreshHeroRect, { passive: true });
  window.addEventListener("scroll", refreshHeroRect, { passive: true });
}

function hexToRgb(hex) {
  const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) return { r: 0, g: 0, b: 0 };

  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16)
  };
}

function initFeaturesDotGrid() {
  const section = document.querySelector("[data-features-dot-grid]");
  const canvas = section?.querySelector("[data-dot-grid-canvas]");
  if (!section || !canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const config = {
    dotSize: 5,
    gap: 13,
    baseColor: "#35353a",
    activeColor: "#938efd",
    proximity: 230,
    speedTrigger: 95,
    shockRadius: 245,
    shockStrength: 4.2,
    maxSpeed: 5000
  };
  const baseRgb = hexToRgb(config.baseColor);
  const activeRgb = hexToRgb(config.activeColor);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    speed: 0,
    inside: false
  };

  let dots = [];
  let width = 0;
  let height = 0;
  let rafId = 0;

  const buildGrid = () => {
    const rect = section.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = config.dotSize + config.gap;
    const cols = Math.ceil((width + config.gap) / cell);
    const rows = Math.ceil((height + config.gap) / cell);
    const gridW = cell * cols - config.gap;
    const gridH = cell * rows - config.gap;
    const startX = (width - gridW) / 2 + config.dotSize / 2;
    const startY = (height - gridH) / 2 + config.dotSize / 2;

    dots = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        dots.push({
          cx: startX + col * cell,
          cy: startY + row * cell,
          xOffset: 0,
          yOffset: 0,
          vx: 0,
          vy: 0
        });
      }
    }
  };

  const dotInfluence = (distanceSquared) => {
    if (!pointer.inside || distanceSquared > config.proximity * config.proximity) {
      return 0;
    }

    const distance = Math.sqrt(distanceSquared);
    return Math.pow(1 - distance / config.proximity, 0.46);
  };

  const dotColor = (amount) => {
    if (amount <= 0) {
      return config.baseColor;
    }

    const colorAmount = Math.min(1, amount * 1.34);
    const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * colorAmount);
    const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * colorAmount);
    const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * colorAmount);
    return `rgb(${r},${g},${b})`;
  };

  const addImpulse = (originX, originY, strength, velocityX = 0, velocityY = 0, radius = config.proximity) => {
    for (const dot of dots) {
      const dx = dot.cx - originX;
      const dy = dot.cy - originY;
      const distance = Math.hypot(dx, dy);
      if (distance > radius) continue;

      const falloff = Math.max(0, 1 - distance / radius);
      dot.vx += (dx * 0.045 * strength + velocityX * 0.004) * falloff;
      dot.vy += (dy * 0.045 * strength + velocityY * 0.004) * falloff;
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (const dot of dots) {
      if (!reduceMotion.matches) {
        dot.vx += -dot.xOffset * 0.028;
        dot.vy += -dot.yOffset * 0.028;
        dot.vx *= 0.875;
        dot.vy *= 0.875;
        dot.xOffset += dot.vx;
        dot.yOffset += dot.vy;
      }

      const x = dot.cx + dot.xOffset;
      const y = dot.cy + dot.yOffset;
      const dx = dot.cx - pointer.x;
      const dy = dot.cy - pointer.y;
      const influence = dotInfluence(dx * dx + dy * dy);

      ctx.beginPath();
      ctx.arc(x, y, config.dotSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = dotColor(influence);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(draw);
  };

  const updatePointer = (event) => {
    const now = performance.now();
    const rect = section.getBoundingClientRect();
    const dt = pointer.lastTime ? Math.max(16, now - pointer.lastTime) : 16;
    let vx = ((event.clientX - pointer.lastX) / dt) * 1000;
    let vy = ((event.clientY - pointer.lastY) / dt) * 1000;
    let speed = Math.hypot(vx, vy);

    if (speed > config.maxSpeed) {
      const scale = config.maxSpeed / speed;
      vx *= scale;
      vy *= scale;
      speed = config.maxSpeed;
    }

    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    pointer.lastTime = now;
    pointer.speed = speed;
    pointer.inside = true;

    if (!reduceMotion.matches && speed > config.speedTrigger) {
      addImpulse(pointer.x, pointer.y, 1, vx, vy);
    }
  };

  const shock = (event) => {
    if (reduceMotion.matches) return;
    const rect = section.getBoundingClientRect();
    addImpulse(
      event.clientX - rect.left,
      event.clientY - rect.top,
      config.shockStrength,
      0,
      0,
      config.shockRadius
    );
  };

  buildGrid();
  draw();

  section.addEventListener("pointerenter", updatePointer, { passive: true });
  section.addEventListener("pointermove", updatePointer, { passive: true });
  section.addEventListener("pointerdown", shock, { passive: true });
  section.addEventListener("pointerleave", () => {
    pointer.inside = false;
    pointer.x = Number.POSITIVE_INFINITY;
    pointer.y = Number.POSITIVE_INFINITY;
    pointer.lastTime = 0;
  }, { passive: true });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(buildGrid);
    observer.observe(section);
  } else {
    window.addEventListener("resize", buildGrid, { passive: true });
  }
}

function initFeaturesVideoTabs() {
  const section = document.querySelector("[data-features-video-tabs]");
  const video = section?.querySelector("[data-features-video]");
  const items = Array.from(section?.querySelectorAll("[data-video-src]") || []);
  if (!section || !video || !items.length) return;

  let activeItem = items.find((item) => item.classList.contains("is-active")) || items[0];
  let rafId = 0;

  const setProgress = (item, progress) => {
    item.style.setProperty("--progress", String(clamp(progress, 0, 1)));
  };

  const syncProgress = () => {
    const duration = video.duration;
    const progress = Number.isFinite(duration) && duration > 0 ? video.currentTime / duration : 0;

    items.forEach((item) => {
      setProgress(item, item === activeItem ? progress : 0);
    });

    rafId = window.requestAnimationFrame(syncProgress);
  };

  const playActiveVideo = () => {
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Muted autoplay can still be blocked in some browser modes.
      });
    }
  };

  const activateItem = (item) => {
    if (!item || item === activeItem) {
      playActiveVideo();
      return;
    }

    activeItem = item;
    items.forEach((entry) => {
      const isActive = entry === activeItem;
      entry.classList.toggle("is-active", isActive);
      entry.setAttribute("aria-pressed", String(isActive));
      setProgress(entry, 0);
    });

    video.pause();
    video.src = activeItem.dataset.videoSrc;
    video.currentTime = 0;
    video.load();
    playActiveVideo();
  };

  items.forEach((item) => {
    item.setAttribute("aria-pressed", String(item === activeItem));
    item.addEventListener("click", () => activateItem(item));
  });

  if (activeItem?.dataset.videoSrc) {
    video.src = activeItem.dataset.videoSrc;
    video.load();
  }

  video.addEventListener("loadedmetadata", () => {
    setProgress(activeItem, 0);
    playActiveVideo();
  });

  video.addEventListener("error", () => {
    setProgress(activeItem, 0);
  });

  syncProgress();
  playActiveVideo();
}

function initHowWorks() {
  const section = document.querySelector("[data-how-section]");
  if (!section) return;

  const steps = Array.from(section.querySelectorAll("[data-how-step]"));
  const card = section.querySelector("[data-how-card]");
  const frontFace = section.querySelector(".how-flip-front");
  const backFace = section.querySelector(".how-flip-back");
  const frontImage = frontFace?.querySelector("img");
  const backImage = backFace?.querySelector("img");
  if (!steps.length || !card || !frontFace || !backFace || !frontImage || !backImage) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const images = [
    {
      src: "assets/images/how-it-works/step-1-products.jpg",
      alt: "Custom products selected for a brand launch"
    },
    {
      src: "assets/images/how-it-works/step-2-storefront.jpg",
      alt: "Connected ecommerce storefront for selling products"
    },
    {
      src: "assets/images/how-it-works/step-3-inventory.jpg",
      alt: "Made-to-order inventory workflow without upfront stock risk"
    },
    {
      src: "assets/images/how-it-works/step-4-fulfillment.jpg",
      alt: "Fulfillment, shipping, and payout operations handled by Fento"
    }
  ];

  let activeIndex = -1;
  let visualIndex = 0;
  let flipped = false;

  const setFaceImage = (face, image, data) => {
    face.classList.remove("is-missing");
    image.hidden = false;
    image.alt = data.alt;
    image.src = data.src;
  };

  const closeStep = (step) => {
    step.classList.remove("is-active");
    step.querySelector(".how-step-header")?.setAttribute("aria-expanded", "false");
    activeIndex = -1;
  };

  const previewStep = (nextIndex) => {
    if (!images[nextIndex]) return;
    if (nextIndex === visualIndex) return;

    const incomingFace = flipped ? frontFace : backFace;
    const incomingImage = flipped ? frontImage : backImage;
    setFaceImage(incomingFace, incomingImage, images[nextIndex]);

    visualIndex = nextIndex;
    if (reduceMotion.matches) {
      card.classList.toggle("is-flipped", !flipped);
      flipped = !flipped;
      return;
    }

    requestAnimationFrame(() => {
      flipped = !flipped;
      card.classList.toggle("is-flipped", flipped);
    });
  };

  const activateStep = (nextIndex) => {
    if (!images[nextIndex]) return;

    if (nextIndex === activeIndex) return;

    steps.forEach((step, index) => {
      const isActive = index === nextIndex;
      step.classList.toggle("is-active", isActive);
      step.querySelector(".how-step-header")?.setAttribute("aria-expanded", String(isActive));
    });

    activeIndex = nextIndex;
    previewStep(nextIndex);
  };

  const toggleStep = (nextIndex) => {
    if (nextIndex === activeIndex) {
      closeStep(steps[nextIndex]);
      return;
    }

    activateStep(nextIndex);
  };

  steps.forEach((step, index) => {
    const header = step.querySelector(".how-step-header");
    const body = step.querySelector(".how-step-body");
    if (!header) return;

    header.addEventListener("click", () => toggleStep(index));
    body?.addEventListener("click", () => toggleStep(index));
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal-on-scroll");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  items.forEach((item) => observer.observe(item));
}

function initFaq() {
  const faq = document.querySelector("[data-accordion]");
  if (!faq) return;

  const closeAll = () => {
    faq.querySelectorAll(".faq-item").forEach((node) => {
      node.classList.remove("is-open");
      node.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
    });
  };

  const openItem = (item) => {
    closeAll();
    item.classList.add("is-open");
    item.querySelector(".faq-question")?.setAttribute("aria-expanded", "true");
  };

  const toggleItem = (item) => {
    const isOpen = item.classList.contains("is-open");
    closeAll();
    if (!isOpen) openItem(item);
  };

  faq.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => toggleItem(item));
  });
}

function initProductUniverseScroll() {
  const section = document.querySelector("[data-product-universe]");
  const video = section?.querySelector("[data-mystery-video]");
  const videoShell = section?.querySelector(".mystery-video-shell");
  const cards = Array.from(section?.querySelectorAll("[data-scroll-card]") || []);
  if (!section || !video || !videoShell || !cards.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const smoothing = 0.14;
  let duration = 0;
  let targetProgress = 0;
  let smoothedProgress = 0;
  let smoothedTime = 0;
  let measureFrame = 0;
  let scrubFrameId = 0;
  let metadataReady = false;

  const cardRanges = [
    { start: 0.1, peakIn: 0.16, peakOut: 0.27, end: 0.34, y: 24 },
    { start: 0.34, peakIn: 0.42, peakOut: 0.54, end: 0.62, y: 26 },
    { start: 0.62, peakIn: 0.72, peakOut: 1, end: 1, y: 22 }
  ];

  const setCardState = (card, opacity, yOffset, isLive) => {
    card.style.opacity = opacity.toFixed(3);
    card.style.transform = `translate(-50%, -50%) translateY(${yOffset.toFixed(1)}px)`;
    card.classList.toggle("is-live", isLive);
  };

  const cardOpacity = (progress, range) => {
    if (progress < range.start || progress > range.end) return 0;
    if (progress < range.peakIn) return (progress - range.start) / Math.max(0.001, range.peakIn - range.start);
    if (progress <= range.peakOut) return 1;
    return 1 - ((progress - range.peakOut) / Math.max(0.001, range.end - range.peakOut));
  };

  const progressToVideoProgress = (progress) => {
    if (progress <= 0.1) return 0;
    if (progress >= 0.96) return 1;
    return (progress - 0.1) / 0.86;
  };

  const renderCards = (progress) => {
    cards.forEach((card, index) => {
      const range = cardRanges[index];
      const opacity = reduceMotion.matches && index === 2 ? 1 : cardOpacity(progress, range);
      const yOffset = (1 - opacity) * range.y;
      setCardState(card, opacity, yOffset, index === 2 && opacity > 0.6);
    });
  };

  const updateTargetProgress = () => {
    measureFrame = 0;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const progress = reduceMotion.matches ? 1 : clamp((0 - rect.top) / scrollable, 0, 1);
    targetProgress = progress;
    section.style.setProperty("--universe-progress", targetProgress.toFixed(4));
    section.classList.toggle("is-pinned", !reduceMotion.matches && rect.top <= 0 && rect.bottom >= window.innerHeight);
    section.classList.toggle("is-after", !reduceMotion.matches && rect.bottom < window.innerHeight);

    requestScrubFrame();
  };

  function scrubFrame() {
    const progressDelta = targetProgress - smoothedProgress;
    smoothedProgress += progressDelta * smoothing;
    if (Math.abs(progressDelta) < 0.001) smoothedProgress = targetProgress;

    let timeDelta = 0;
    if (metadataReady && Number.isFinite(duration) && duration > 0) {
      const videoProgress = clamp(progressToVideoProgress(targetProgress), 0, 1);
      const targetTime = videoProgress * duration;
      timeDelta = targetTime - smoothedTime;
      smoothedTime += timeDelta * smoothing;
      if (Math.abs(timeDelta) < 0.015) smoothedTime = targetTime;
      if (Math.abs(video.currentTime - smoothedTime) > 0.015) {
        try {
          video.currentTime = smoothedTime;
        } catch (error) {
          videoShell.classList.add("is-missing");
          video.classList.add("is-missing");
        }
      }
    }

    renderCards(smoothedProgress);

    if (Math.abs(targetProgress - smoothedProgress) > 0.001 || Math.abs(timeDelta) > 0.015) {
      scrubFrameId = window.requestAnimationFrame(scrubFrame);
    } else {
      scrubFrameId = 0;
    }
  };

  function requestScrubFrame() {
    if (scrubFrameId) return;
    scrubFrameId = window.requestAnimationFrame(scrubFrame);
  }

  const requestMeasure = () => {
    if (measureFrame) return;
    measureFrame = window.requestAnimationFrame(updateTargetProgress);
  };

  const syncDuration = () => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      duration = video.duration;
      metadataReady = true;
    }
    if (reduceMotion.matches) {
      section.classList.add("is-reduced-motion");
      try {
        smoothedProgress = 1;
        targetProgress = 1;
        smoothedTime = duration;
        video.currentTime = duration;
      } catch (error) {
        videoShell.classList.add("is-missing");
        video.classList.add("is-missing");
      }
    }
    requestMeasure();
  };

  video.pause();
  video.addEventListener("loadedmetadata", syncDuration, { once: true });
  video.addEventListener("durationchange", syncDuration);
  video.addEventListener("error", () => {
    videoShell.classList.add("is-missing");
    video.classList.add("is-missing");
    requestMeasure();
  }, { once: true });

  reduceMotion.addEventListener?.("change", requestMeasure);
  window.addEventListener("scroll", requestMeasure, { passive: true });
  window.addEventListener("resize", requestMeasure);
  video.load();
  updateTargetProgress();

  if (video.readyState >= 1) {
    syncDuration();
  }
}

function initScrollStack() {
  const section = document.querySelector("[data-tilt-grid]");
  const cards = Array.from(section?.querySelectorAll("[data-tilt-card]") || []);
  if (!section || !cards.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (reduceMotion.matches || !canHover.matches) return;

  cards.forEach((card) => {
    let frame = 0;
    let isHovering = false;
    const target = { rotateX: 0, rotateY: 0, shineX: 50, shineY: 50, scale: 1, imageScale: 1.02, overlayY: 0 };
    const current = { rotateX: 0, rotateY: 0, shineX: 50, shineY: 50, scale: 1, imageScale: 1.02, overlayY: 0 };

    const setTiltVars = () => {
      card.style.setProperty("--tilt-rx", `${current.rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-ry", `${current.rotateY.toFixed(2)}deg`);
      card.style.setProperty("--tilt-scale", current.scale.toFixed(4));
      card.style.setProperty("--tilt-image-scale", current.imageScale.toFixed(4));
      card.style.setProperty("--tilt-overlay-y", `${current.overlayY.toFixed(2)}px`);
      card.style.setProperty("--tilt-shine-x", `${current.shineX.toFixed(1)}%`);
      card.style.setProperty("--tilt-shine-y", `${current.shineY.toFixed(1)}%`);
    };

    const resetTilt = () => {
      isHovering = false;
      target.rotateX = 0;
      target.rotateY = 0;
      target.shineX = 50;
      target.shineY = 50;
      target.scale = 1;
      target.imageScale = 1.02;
      target.overlayY = 0;
      if (!frame) frame = window.requestAnimationFrame(applyTilt);
    };

    const applyTilt = () => {
      const smoothing = isHovering ? 0.085 : 0.18;
      current.rotateX += (target.rotateX - current.rotateX) * smoothing;
      current.rotateY += (target.rotateY - current.rotateY) * smoothing;
      current.shineX += (target.shineX - current.shineX) * smoothing;
      current.shineY += (target.shineY - current.shineY) * smoothing;
      current.scale += (target.scale - current.scale) * smoothing;
      current.imageScale += (target.imageScale - current.imageScale) * smoothing;
      current.overlayY += (target.overlayY - current.overlayY) * smoothing;
      setTiltVars();

      const settled =
        Math.abs(target.rotateX - current.rotateX) < 0.03 &&
        Math.abs(target.rotateY - current.rotateY) < 0.03 &&
        Math.abs(target.shineX - current.shineX) < 0.15 &&
        Math.abs(target.shineY - current.shineY) < 0.15 &&
        Math.abs(target.scale - current.scale) < 0.001 &&
        Math.abs(target.imageScale - current.imageScale) < 0.001 &&
        Math.abs(target.overlayY - current.overlayY) < 0.03;

      if (settled) {
        current.rotateX = target.rotateX;
        current.rotateY = target.rotateY;
        current.shineX = target.shineX;
        current.shineY = target.shineY;
        current.scale = target.scale;
        current.imageScale = target.imageScale;
        current.overlayY = target.overlayY;
        setTiltVars();
        frame = 0;
        if (!isHovering) card.classList.remove("is-tilting");
        return;
      }

      frame = window.requestAnimationFrame(applyTilt);
    };

    const requestTilt = (event) => {
      const rect = card.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      const rotateAmplitude = 5.6;
      target.rotateX = (0.5 - y) * rotateAmplitude;
      target.rotateY = (x - 0.5) * rotateAmplitude;
      target.shineX = x * 100;
      target.shineY = y * 100;
      target.scale = 1.012;
      target.imageScale = 1.035;
      target.overlayY = -3.5;
      if (!frame) frame = window.requestAnimationFrame(applyTilt);
    };

    card.addEventListener("pointerenter", (event) => {
      isHovering = true;
      card.classList.add("is-tilting");
      requestTilt(event);
    }, { passive: true });

    card.addEventListener("pointermove", requestTilt, { passive: true });
    card.addEventListener("pointerleave", resetTilt, { passive: true });
    card.addEventListener("pointercancel", resetTilt, { passive: true });
  });
}

function initGrowthProductTilt() {
  const card = document.querySelector("[data-growth-tilt-card]");
  if (!card) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (reduceMotion.matches || !canHover.matches) return;

  let frame = 0;
  let isHovering = false;
  const target = {
    rotateX: 0,
    rotateY: 0,
    shineX: 50,
    shineY: 50,
    shineOpacity: 0,
    scale: 1,
    floatX: 0,
    floatY: 0,
    shapeScale: 1
  };
  const current = { ...target };

  const setTiltVars = () => {
    card.style.setProperty("--growth-tilt-rx", `${current.rotateX.toFixed(2)}deg`);
    card.style.setProperty("--growth-tilt-ry", `${current.rotateY.toFixed(2)}deg`);
    card.style.setProperty("--growth-tilt-scale", current.scale.toFixed(4));
    card.style.setProperty("--growth-shine-x", `${current.shineX.toFixed(1)}%`);
    card.style.setProperty("--growth-shine-y", `${current.shineY.toFixed(1)}%`);
    card.style.setProperty("--growth-shine-opacity", current.shineOpacity.toFixed(3));
    card.style.setProperty("--growth-float-x", `${current.floatX.toFixed(2)}px`);
    card.style.setProperty("--growth-float-y", `${current.floatY.toFixed(2)}px`);
    card.style.setProperty("--growth-shape-scale", current.shapeScale.toFixed(4));
  };

  const applyTilt = () => {
    const smoothing = isHovering ? 0.105 : 0.18;
    current.rotateX += (target.rotateX - current.rotateX) * smoothing;
    current.rotateY += (target.rotateY - current.rotateY) * smoothing;
    current.shineX += (target.shineX - current.shineX) * smoothing;
    current.shineY += (target.shineY - current.shineY) * smoothing;
    current.shineOpacity += (target.shineOpacity - current.shineOpacity) * smoothing;
    current.scale += (target.scale - current.scale) * smoothing;
    current.floatX += (target.floatX - current.floatX) * smoothing;
    current.floatY += (target.floatY - current.floatY) * smoothing;
    current.shapeScale += (target.shapeScale - current.shapeScale) * smoothing;
    setTiltVars();

    const settled =
      Math.abs(target.rotateX - current.rotateX) < 0.03 &&
      Math.abs(target.rotateY - current.rotateY) < 0.03 &&
      Math.abs(target.shineX - current.shineX) < 0.15 &&
      Math.abs(target.shineY - current.shineY) < 0.15 &&
      Math.abs(target.shineOpacity - current.shineOpacity) < 0.01 &&
      Math.abs(target.scale - current.scale) < 0.001 &&
      Math.abs(target.floatX - current.floatX) < 0.03 &&
      Math.abs(target.floatY - current.floatY) < 0.03 &&
      Math.abs(target.shapeScale - current.shapeScale) < 0.001;

    if (settled) {
      Object.assign(current, target);
      setTiltVars();
      frame = 0;
      if (!isHovering) card.classList.remove("is-tilting");
      return;
    }

    frame = window.requestAnimationFrame(applyTilt);
  };

  const requestTilt = (event) => {
    const rect = card.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    const rotateAmplitude = 10.5;

    target.rotateX = (0.5 - y) * rotateAmplitude;
    target.rotateY = (x - 0.5) * rotateAmplitude;
    target.shineX = x * 100;
    target.shineY = y * 100;
    target.shineOpacity = 0.42;
    target.scale = 1.035;
    target.floatX = (x - 0.5) * 16;
    target.floatY = (y - 0.5) * 12 - 2;
    target.shapeScale = 1.025;

    if (!frame) frame = window.requestAnimationFrame(applyTilt);
  };

  const resetTilt = () => {
    isHovering = false;
    Object.assign(target, {
      rotateX: 0,
      rotateY: 0,
      shineX: 50,
      shineY: 50,
      shineOpacity: 0,
      scale: 1,
      floatX: 0,
      floatY: 0,
      shapeScale: 1
    });
    if (!frame) frame = window.requestAnimationFrame(applyTilt);
  };

  card.addEventListener("pointerenter", (event) => {
    isHovering = true;
    card.classList.add("is-tilting");
    requestTilt(event);
  }, { passive: true });

  card.addEventListener("pointermove", requestTilt, { passive: true });
  card.addEventListener("pointerleave", resetTilt, { passive: true });
  card.addEventListener("pointercancel", resetTilt, { passive: true });
}

function initProducts() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) return;

  const search = document.querySelector("[data-product-search]");
  const filterRow = document.querySelector("[data-product-filters]");
  const empty = document.querySelector("[data-empty-products]");
  const categoryCards = document.querySelector("[data-category-cards]");
  let activeCategory = "All";
  let activeGroup = "";
  const categories = ["All", ...Array.from(new Set(productData.map((product) => product.category)))];
  const productByName = new Map(productData.map((product) => [product.name, product]));

  if (filterRow) {
    filterRow.innerHTML = categories.map((category) => (
      `<button class="filter-chip interactive-lift${category === "All" ? " is-active" : ""}" type="button" data-category="${category}">${category}</button>`
    )).join("");

    filterRow.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      activeGroup = "";
      syncCategoryCards();
      filterRow.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProducts();
    });
  }

  if (search) {
    search.addEventListener("input", () => {
      activeGroup = "";
      syncCategoryCards();
      renderProducts();
    });
  }

  if (categoryCards) {
    categoryCards.addEventListener("click", (event) => {
      const card = event.target.closest("[data-category-group]");
      if (!card) return;
      activeGroup = card.dataset.categoryGroup;
      activeCategory = "All";
      if (search) search.value = "";
      filterRow?.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.toggle("is-active", chip.dataset.category === "All");
      });
      syncCategoryCards();
      renderProducts();
      document.querySelector("#product-discovery")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function renderProducts() {
    const query = (search?.value || "").trim().toLowerCase();
    const products = productData.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesGroup = !activeGroup || productMatchesCategoryGroup(product, activeGroup);
      const searchable = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      return matchesCategory && matchesGroup && searchable.includes(query);
    });

    grid.innerHTML = discoveryRows.map((row) => {
      const rowProducts = row.products
        .map((name) => productByName.get(name))
        .filter((product) => product && products.includes(product));

      if (!rowProducts.length) return "";

      return `
        <section class="product-discovery-row" aria-labelledby="${slugify(row.title)}-title">
          <div class="discovery-row-heading">
            <div>
              <p class="eyebrow">${row.badge}</p>
              <h3 id="${slugify(row.title)}-title">${row.title}</h3>
            </div>
            <span>${rowProducts.length} launch directions</span>
          </div>
          <div class="discovery-card-track">
            ${rowProducts.map((product, index) => productCardTemplate(enrichProduct(product, row.badge), index)).join("")}
          </div>
        </section>
      `;
    }).join("");
    if (empty) empty.hidden = products.length > 0;

    hydrateProductImages(grid);

    grid.querySelectorAll(".product-card").forEach((card) => {
      card.addEventListener("dblclick", () => {
        const product = productData.find((item) => item.name === card.dataset.productName);
        if (product) openProductModal(product);
      });

      card.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        const product = productData.find((item) => item.name === card.dataset.productName);
        if (product) openProductModal(product);
      });
    });

    grid.querySelectorAll("[data-product-action]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const product = productData.find((item) => item.name === button.dataset.productAction);
        if (product) openProductModal(product);
      });
    });
  }

  function syncCategoryCards() {
    categoryCards?.querySelectorAll("[data-category-group]").forEach((card) => {
      card.classList.toggle("is-active", Boolean(activeGroup) && card.dataset.categoryGroup === activeGroup);
    });
  }

  renderProducts();
  initProductModal();
}

function productCardTemplate(product, index) {
  return `
    <article class="product-card interactive-lift reveal-on-scroll is-visible" tabindex="0" data-product-name="${escapeHTML(product.name)}" style="--accent:${product.accent};--card-index:${index}">
      <div class="product-visual-wrap">
        <span class="product-badge">${product.badge}</span>
        <!-- Replace this future asset with a real transparent product render at ${product.file}. -->
        <img class="product-img is-missing" data-product-src="${product.file}" alt="${escapeHTML(product.name)}" hidden>
        <div class="product-object ${product.kind}" aria-hidden="true"></div>
      </div>
      <div class="product-card-meta">
        <div>
          <h3>${product.name}</h3>
          <p class="product-category">${product.category}</p>
        </div>
        <p class="product-price">From ${product.price}</p>
      </div>
      <div class="option-row">
        <span>Colors</span>
        <div class="swatches" aria-label="${product.name} color options">
          ${product.colors.map((color) => `<span class="swatch" style="--swatch:${color}"></span>`).join("")}
        </div>
      </div>
      <div class="option-row">
        <span>Sizes</span>
        <div class="size-list">
          ${product.sizes.map((size) => `<span class="size-pill">${size}</span>`).join("")}
        </div>
      </div>
      <button class="product-card-action" type="button" data-product-action="${escapeHTML(product.name)}">Customize &amp; Sell</button>
    </article>
  `;
}

function enrichProduct(product, badge) {
  return {
    ...product,
    badge,
    price: productPrices[product.name] || "$12"
  };
}

function hydrateProductImages(scope) {
  if (!document.documentElement.hasAttribute("data-load-product-assets")) return;

  scope.querySelectorAll("[data-product-src]").forEach(async (image) => {
    const source = image.dataset.productSrc;
    if (!source) return;

    try {
      const response = await fetch(source, { method: "HEAD" });
      if (!response.ok) return;

      image.addEventListener("error", () => {
        image.classList.add("is-missing");
        image.hidden = true;
        image.setAttribute("aria-hidden", "true");
      }, { once: true });

      image.addEventListener("load", () => {
        image.classList.remove("is-missing");
        image.hidden = false;
        image.removeAttribute("aria-hidden");
      }, { once: true });

      image.src = source;
    } catch (error) {
      image.classList.add("is-missing");
      image.hidden = true;
      image.setAttribute("aria-hidden", "true");
    }
  });
}

function productMatchesCategoryGroup(product, groupKey) {
  const group = categoryGroups[groupKey];
  if (!group) return true;
  const categoryMatch = group.categories?.includes(product.category);
  const productMatch = group.products?.includes(product.name);
  return Boolean(categoryMatch || productMatch);
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[character]));
}

function initProductModal() {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;

  modal.querySelectorAll("[data-modal-close]").forEach((closer) => {
    closer.addEventListener("click", closeProductModal);
  });

  modal.addEventListener("dblclick", (event) => {
    if (event.target.closest(".modal-card")) closeProductModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeProductModal();
  });

  const tilt = modal.querySelector("[data-modal-tilt]");
  const visual = modal.querySelector("[data-modal-visual]");
  if (tilt && visual) {
    tilt.addEventListener("mousemove", (event) => {
      const rect = tilt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = `rotateY(${x * 18}deg) rotateX(${y * -14}deg) translateZ(18px)`;
    });

    tilt.addEventListener("mouseleave", () => {
      visual.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0)";
    });
  }
}

function openProductModal(product) {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;

  const visual = modal.querySelector("[data-modal-visual]");
  const title = modal.querySelector("[data-modal-title]");
  const category = modal.querySelector("[data-modal-category]");
  const description = modal.querySelector("[data-modal-description]");
  const colors = modal.querySelector("[data-modal-colors]");
  const sizes = modal.querySelector("[data-modal-sizes]");

  if (visual) {
    visual.innerHTML = `<div class="product-object ${product.kind}" style="--accent:${product.accent}" aria-hidden="true"></div>`;
  }
  if (title) title.textContent = product.name;
  if (category) category.textContent = product.category;
  if (description) description.textContent = product.description;
  if (colors) colors.innerHTML = product.colors.map((color) => `<span class="swatch" style="--swatch:${color}"></span>`).join("");
  if (sizes) sizes.innerHTML = product.sizes.map((size) => `<span class="modal-size">${size}</span>`).join("");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  const modal = document.querySelector("[data-product-modal]");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initFrostForm() {
  const wrapper = document.querySelector("[data-frost-experience]");
  const canvas = document.querySelector("[data-frost-canvas]");
  const form = document.querySelector("[data-contact-form]");
  const success = document.querySelector("[data-form-success]");
  const instruction = document.querySelector("[data-frost-instruction]");
  if (!wrapper || !canvas || !form) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let revealedAmount = 0;

  const drawFrost = () => {
    const rect = wrapper.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "rgba(255,255,255,0.88)");
    gradient.addColorStop(0.52, "rgba(228,226,255,0.82)");
    gradient.addColorStop(1, "rgba(147,142,253,0.56)");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "rgba(255,255,255,0.3)";
    for (let i = 0; i < 180; i += 1) {
      const x = (i * 73) % rect.width;
      const y = (i * 131) % rect.height;
      ctx.beginPath();
      ctx.arc(x, y, (i % 5) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(255,255,255,0.36)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 22; i += 1) {
      const y = (i / 22) * rect.height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(rect.width * 0.28, y - 20, rect.width * 0.62, y + 32, rect.width, y - 10);
      ctx.stroke();
    }
  };

  const wipeAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";

    const wipe = ctx.createRadialGradient(x, y, 0, x, y, 82);
    wipe.addColorStop(0, "rgba(0,0,0,0.95)");
    wipe.addColorStop(0.65, "rgba(0,0,0,0.58)");
    wipe.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = wipe;
    ctx.beginPath();
    ctx.arc(x, y, 84, 0, Math.PI * 2);
    ctx.fill();

    revealedAmount += 1;
    if (revealedAmount > 2 && instruction) instruction.classList.add("is-hidden");
    if (revealedAmount > 16) {
      canvas.style.pointerEvents = "none";
      canvas.style.opacity = "0.22";
    }
  };

  drawFrost();
  window.addEventListener("resize", drawFrost);

  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    wipeAt(event.clientX, event.clientY);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!drawing) return;
    wipeAt(event.clientX, event.clientY);
  });

  canvas.addEventListener("pointerup", () => {
    drawing = false;
  });

  canvas.addEventListener("pointercancel", () => {
    drawing = false;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (success) success.hidden = false;
    form.reset();
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}
