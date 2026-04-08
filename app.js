// ─── DATA ───────────────────────────────────────────────────────────
const products = [
  { id: 1,  brand: "Foran Beauty", name: "Fijadores", price: 16000, badge: null, desc: "Fijación duradera para tu look.", img: "img/fijador.webp", swatches:["#0A1B3A"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:50 },
  { id: 2,  brand: "Foran Beauty", name: "Agua de rosas", price: 16000, badge: null, desc: "Refresca e hidrata la piel.", img: "img/agua_rosas.webp", swatches:["#5B8DFF"], palette:["#5ED7FF","#F6F8FC","#2F6DE0"], rating:5, reviews:40 },
  { id: 3,  brand: "Foran Beauty", name: "Gloss cherry color", price: 13000, badge: null, desc: "Brillo cherry cómodo y bonito.", img: "img/gloss_cherry.webp", swatches:["#2F6DE0"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:35 },
  { id: 4,  brand: "Foran Beauty", name: "Corrector Aura", price: 21000, badge: null, desc: "Cobertura suave y natural.", img: "img/corrector_aura.webp", swatches:["#F6F8FC"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:60 },
  { id: 5,  brand: "Foran Beauty", name: "Duo rubor crema y polvo Toy", price: 16000, badge: null, desc: "Rubor en crema + polvo.", img: "img/rubor_toy.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:45 },
  { id: 6,  brand: "Foran Beauty", name: "Rubor cat lips and cheeks", price: 16000, badge: null, desc: "Para mejillas y labios.", img: "img/rubor_cat.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:38 },
  { id: 7,  brand: "Foran Beauty", name: "Gloss cotton candy", price: 15000, badge: null, desc: "Gloss dulce y brillante.", img: "img/gloss_cotton.webp", swatches:["#5ED7FF"], palette:["#5ED7FF","#F6F8FC","#2F6DE0"], rating:5, reviews:32 },
  { id: 8,  brand: "Foran Beauty", name: "Borlas", price: 6000, badge: null, desc: "Aplicación suave y uniforme.", img: "img/brolas.webp", swatches:["#F6F8FC"], palette:["#F6F8FC","#E9EEF6","#5B8DFF"], rating:5, reviews:20 },
  { id: 9,  brand: "Foran Beauty", name: "Gloss Aura", price: 21000, badge: null, desc: "Brillo premium tipo aura.", img: "img/gloss_aura.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:28 },
  { id: 10, brand: "Foran Beauty", name: "Rubor vergüenza", price: 20000, badge: null, desc: "Rubor rosado elegante.", img: "img/rubor_verguenza.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:30 },
  { id: 11, brand: "Foran Beauty", name: "Polvo translucido", price: 20000, badge: null, desc: "Sellado ligero sin peso.", img: "img/polvo_translucido.webp", swatches:["#F6F8FC"], palette:["#F6F8FC","#E9EEF6","#5B8DFF"], rating:5, reviews:55 },
  { id: 12, brand: "Foran Beauty", name: "Esponja panda", price: 11000, badge: null, desc: "Difuminado perfecto.", img: "img/esponja_panda.webp", swatches:["#070B14"], palette:["#070B14","#F6F8FC","#2F6DE0"], rating:5, reviews:44 },
  { id: 13, brand: "Foran Beauty", name: "Papelitos antigrasa", price: 10000, badge: null, desc: "Controla brillo en segundos.", img: "img/papelitos_antigrasa.webp", swatches:["#F6F8FC"], palette:["#F6F8FC","#E9EEF6","#5B8DFF"], rating:5, reviews:25 },
  { id: 14, brand: "Foran Beauty", name: "Delineador de labios", price: 7000, badge: null, desc: "Definición precisa.", img: "img/delineador_labios.webp", swatches:["#070B14"], palette:["#070B14","#F6F8FC","#2F6DE0"], rating:5, reviews:41 },
  { id: 15, brand: "Foran Beauty", name: "Brocha doble P220", price: 15000, badge: null, desc: "Brocha doble uso.", img: "img/brochas_individuales.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:18 },
  { id: 16, brand: "Foran Beauty", name: "Brocha polvo P101", price: 15000, badge: null, desc: "Para polvo suelto o compacto.", img: "img/brochas_individuales.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:18 },
  { id: 17, brand: "Foran Beauty", name: "Kit de cejas bakery", price: 16000, badge: null, desc: "Cejas definidas y naturales.", img: "img/kit_cejas.webp", swatches:["#0A1B3A"], palette:["#0A1B3A","#F6F8FC","#2F6DE0"], rating:5, reviews:22 },
  { id: 19, brand: "Foran Beauty", name: "Kit labios furia", price: 25000, badge: null, desc: "Combo labial completo.", img: "img/kit_furia.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:27 },
  { id: 20, brand: "Foran Beauty", name: "Pestañina vaquera", price: 16000, badge: null, desc: "Pestañas con volumen.", img: "img/pestañina_vaquera.webp", swatches:["#070B14"], palette:["#070B14","#2F6DE0","#F6F8FC"], rating:5, reviews:34 },
  { id: 21, brand: "Foran Beauty", name: "Sombras chocolate", price: 16000, badge: null, desc: "Tonos cálidos tipo chocolate.", img: "img/sombras_chocolate.webp", swatches:["#0C2A5A"], palette:["#0C2A5A","#F6F8FC","#2F6DE0"], rating:5, reviews:26 },
  { id: 22, brand: "Foran Beauty", name: "Ilumiador cosmos", price: 25000, badge: null, desc: "Iluminación intensa.", img: "img/iluminador_cosmos.webp", swatches:["#5ED7FF"], palette:["#5ED7FF","#2F6DE0","#F6F8FC"], rating:5, reviews:33 },
  { id: 23, brand: "Foran Beauty", name: "Bronzer stamp", price: 20000, badge: null, desc: "Bronceado natural.", img: "img/brozer_stamp.webp", swatches:["#123A7A"], palette:["#123A7A","#F6F8FC","#0A1B3A"], rating:5, reviews:21 },
  { id: 24, brand: "Foran Beauty", name: "Trio cupcake", price: 16000, badge: null, desc: "Trío para look completo.", img: "img/trio_cupcake.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:17 },
  { id: 25, brand: "Foran Beauty", name: "Corrector Rebel", price: 11000, badge: null, desc: "Corrector práctico.", img: "img/corrector_rebel.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:24 },
  { id: 26, brand: "Foran Beauty", name: "Rubor mia", price: 26000, badge: null, desc: "Rubor premium.", img: "img/rubor_mia.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:20 },
  { id: 27, brand: "Foran Beauty", name: "Rubor Beverly hills", price: 15000, badge: null, desc: "Rubor clásico.", img: "img/beverly_hills.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:16 },
  { id: 28, brand: "Foran Beauty", name: "Rubor stamp", price: 20000, badge: null, desc: "Rubor con sello.", img: "img/rubor_stamp.webp", swatches:["#2F6DE0"], palette:["#2F6DE0","#F6F8FC","#0A1B3A"], rating:5, reviews:18 },
  { id: 29, brand: "Foran Beauty", name: "Rubor eclipse", price: 12000, badge: null, desc: "Rubor suave.", img: "img/rubor_eclipse.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:14 },
  { id: 30, brand: "Foran Beauty", name: "Rubor dona", price: 12000, badge: null, desc: "Rubor tipo dona.", img: "img/rubor_dona.webp", swatches:["#5B8DFF"], palette:["#5B8DFF","#F6F8FC","#0A1B3A"], rating:5, reviews:14 },
  { id: 31, brand: "Foran Beauty", name: "Vitamina C", price: 20000, badge: null, desc: "Cuidado e iluminación.", img: "img/vitamina_c.webp", swatches:["#5ED7FF"], palette:["#5ED7FF","#F6F8FC","#2F6DE0"], rating:5, reviews:23 },
  { id: 32, brand: "Foran Beauty", name: "Aura mocca", price: 16000, badge: null, desc: "Tono mocca irresistible.", img: "img/aura_moca.jpeg", swatches:["#6B3F2A"], palette:["#6B3F2A","#F6F8FC","#2F6DE0"], rating:5, reviews:0 },
  { id: 33, brand: "Foran Beauty", name: "Cat Lips hidratante con color", price: 16000, badge: null, desc: "Hidratación y color en un solo paso.", img: "img/cat_lips.jpeg", swatches:["#C2556A"], palette:["#C2556A","#F6F8FC","#2F6DE0"], rating:5, reviews:0 },
  { id: 34, brand: "Foran Beauty", name: "Delineador negro", price: 20000, badge: null, desc: "Línea precisa y duradera.", img: "img/delineador_negro.jpeg", swatches:["#070B14"], palette:["#070B14","#F6F8FC","#2F6DE0"], rating:5, reviews:0 },
  { id: 35, brand: "Foran Beauty", name: "Pestañina Cat", price: 16000, badge: null, desc: "Volumen y definición al estilo cat.", img: "img/pestañina_cat.jpeg", swatches:["#070B14"], palette:["#070B14","#2F6DE0","#F6F8FC"], rating:5, reviews:0 },
  { id: 36, brand: "Foran Beauty", name: "Polvos Banana Translúcidos Compactos", price: 13000, badge: null, desc: "Sellado luminoso efecto banana.", img: "img/banana_tanslucido.jpeg", swatches:["#F5E6A3"], palette:["#F5E6A3","#F6F8FC","#2F6DE0"], rating:5, reviews:0 },
];

// ─── CURSOR ──────────────────────────────────────────────────────────
const cursor = document.getElementById("cursor");
let cx = -100, cy = -100, tx = -100, ty = -100;

document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
document.addEventListener("mouseenter", () => (cursor.style.opacity = 1));
document.addEventListener("mouseleave", () => (cursor.style.opacity = 0));
document.addEventListener("mouseover", (e) => {
  if (e.target.tagName === "BUTTON" || e.target.tagName === "A" || e.target.closest(".product-card")) {
    cursor.classList.add("expand");
  } else {
    cursor.classList.remove("expand");
  }
});

function animateCursor() {
  cx += (tx - cx) * 0.18;
  cy += (ty - cy) * 0.18;
  cursor.style.left = cx + "px";
  cursor.style.top = cy + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

const tickerItems = [
  "Distribuidora Trendy",
  "Distribuidora Trendy",
  "Distribuidora Trendy",
  "Distribuidora Trendy",
];

const track = document.getElementById("tickerTrack");
if (track) {
  [...tickerItems, ...tickerItems].forEach((t) => {
    const el = document.createElement("span");
    el.className = "ticker-item";
    el.textContent = t;
    track.appendChild(el);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 3000);
}

function formatMoney(n) {
  return `$${Number(n).toLocaleString("es-CO")}`;
}

const bagBtn = document.getElementById("bagBtn");
const bag = document.getElementById("bag");
const bagBackdrop = document.getElementById("bagBackdrop");
const bagClose = document.getElementById("bagClose");
const bagItemsEl = document.getElementById("bagItems");
const bagTotalEl = document.getElementById("bagTotal");
const bagCheckout = document.getElementById("bagCheckout");

let bagItems = []; 

function openBag() {
  if (bag) bag.classList.add("open");
  else showToast(bagItems.length ? `Tienes ${bagItems.reduce((a, x) => a + x.qty, 0)} en la bolsa` : "Bolsa vacía");
}
function closeBag() { if (bag) bag.classList.remove("open"); }

function updateBagBtnCount() {
  if (!bagBtn) return;
  const count = bagItems.reduce((a, it) => a + it.qty, 0);
  bagBtn.textContent = `Bolsa (${count})`;
}

function renderBag() {
  updateBagBtnCount();
  if (!bagItemsEl || !bagTotalEl) return;

  if (!bagItems.length) {
    bagItemsEl.innerHTML = `<div class="bag-empty">Tu bolsa está vacía. Agrega productos para verlos aquí.</div>`;
    bagTotalEl.textContent = formatMoney(0);
    return;
  }

  bagItemsEl.innerHTML = bagItems.map((it) => `
    <div class="bag-item" data-bag-item="${it.id}">
      <div>
        <div class="bag-item-name">${it.name}</div>
        <div class="bag-item-meta">${it.brand}</div>
      </div>

      <div class="bag-item-right">
        <div class="bag-item-price">${formatMoney(it.price * it.qty)}</div>

        <div class="bag-item-qty">
          <button class="qty-btn" type="button" data-qty-dec="${it.id}">−</button>
          <span class="qty-num">${it.qty}</span>
          <button class="qty-btn" type="button" data-qty-inc="${it.id}">+</button>
        </div>

        <button class="remove-btn" type="button" data-remove="${it.id}">Quitar</button>
      </div>
    </div>
  `).join("");

  const total = bagItems.reduce((a, it) => a + it.price * it.qty, 0);
  bagTotalEl.textContent = formatMoney(total);
}

function addToBagById(pid) {
  const p = products.find((x) => x.id === pid);
  if (!p) return;

  const existing = bagItems.find((x) => x.id === pid);
  if (existing) existing.qty += 1;
  else bagItems.push({ id: pid, name: p.name, brand: p.brand, price: p.price, qty: 1 });

  renderBag();
  showToast(`${p.name} agregado`);
}

if (bagBtn) bagBtn.addEventListener("click", () => { openBag(); renderBag(); });
if (bagBackdrop) bagBackdrop.addEventListener("click", closeBag);
if (bagClose) bagClose.addEventListener("click", closeBag);

if (bagItemsEl) {
  bagItemsEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-qty-inc]");
    const dec = e.target.closest("[data-qty-dec]");
    const rem = e.target.closest("[data-remove]");

    if (inc) {
      const id = Number(inc.dataset.qtyInc);
      const it = bagItems.find((x) => x.id === id);
      if (it) it.qty += 1;
      renderBag();
    }

    if (dec) {
      const id = Number(dec.dataset.qtyDec);
      const it = bagItems.find((x) => x.id === id);
      if (!it) return;
      it.qty -= 1;
      if (it.qty <= 0) bagItems = bagItems.filter((x) => x.id !== id);
      renderBag();
    }

    if (rem) {
      const id = Number(rem.dataset.remove);
      bagItems = bagItems.filter((x) => x.id !== id);
      renderBag();
    }
  });
}

if (bagCheckout) {
  bagCheckout.addEventListener("click", () => {
    if (!bagItems.length) return showToast("Tu bolsa está vacía");

    const PHONE = "573053519204";
    const total = bagItems.reduce((a, it) => a + it.price * it.qty, 0);

    const msg = `Hola, quiero hacer este pedido:

${bagItems.map(it => `- ${it.name} x${it.qty} (${formatMoney(it.price * it.qty)})`).join("\n")}

Total: ${formatMoney(total)}

¿Me confirmas disponibilidad y envío?`;

    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  });
}

renderBag();

// ─── STARS ────────────────────────────────────────────────────────────
function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(rating);
    const half = !filled && i < rating;
    return `<span class="star">${filled ? "★" : half ? "⭒" : "☆"}</span>`;
  }).join("");
}

// ─── RENDER PRODUCTS ──────────────────────────────────────────────────
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = "";

  products.forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = idx * 0.07 + "s";
    card.dataset.id = p.id;

    const swatchesHtml = (p.swatches || [])
      .map((s, i) => `<div class="swatch${i === 0 ? " active" : ""}" style="background:${s}" data-color="${s}" data-pid="${p.id}"></div>`)
      .join("");

    const badgeHtml = p.badge
      ? `<div class="product-badge badge-${p.badge}">${p.badge === "new" ? "Nuevo" : p.badge === "sale" ? "Oferta" : "Favorito"}</div>`
      : "";

    const priceHtml = p.oldPrice
      ? `<span class="price-old">${formatMoney(p.oldPrice)}</span><span>${formatMoney(p.price)}</span>`
      : `${formatMoney(p.price)}`;

    card.innerHTML = `
      <div class="product-visual">
        <img class="product-canvas" src="${p.img}" alt="${p.name}" loading="lazy">
        ${badgeHtml}
        <div class="product-overlay">
          <button class="overlay-btn" type="button" data-add="${p.id}">Agregar</button>
          <button class="overlay-btn" type="button" data-detail="${p.id}">Detalles</button>
        </div>
        <div class="product-swatches">${swatchesHtml}</div>
      </div>

      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>

        <div class="product-footer">
          <div>
            <div class="product-stars">
              ${renderStars(p.rating)}
              <span class="rating-count">(${p.reviews})</span>
            </div>
            <div class="product-price">${priceHtml}</div>
          </div>

          <button class="add-btn" type="button" data-plus="${p.id}">+</button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  if (!grid._boundClick) {
    grid.addEventListener("click", onGridClick);
    grid._boundClick = true;
  }

  grid.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", (e) => {
      e.stopPropagation();
      const pid = sw.dataset.pid;
      grid.querySelectorAll(`.swatch[data-pid="${pid}"]`).forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
    });
  });

  const cards = document.querySelectorAll(".product-card");
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.style.animationPlayState = "running")),
    { threshold: 0.1 }
  );

  cards.forEach((el) => {
    el.style.animationPlayState = "paused";
    observer.observe(el);
  });
}

function onGridClick(e) {
  const add = e.target.closest("[data-add]");
  const detail = e.target.closest("[data-detail]");
  const plus = e.target.closest("[data-plus]");

  if (add) {
    const pid = Number(add.dataset.add);
    addToBagById(pid);
    return;
  }

  if (detail) {
    const pid = Number(detail.dataset.detail);
    const p = products.find((x) => x.id === pid);
    if (p) showToast(`Vista rápida de ${p.name}`);
    return;
  }

  if (plus) {
    const pid = Number(plus.dataset.plus);
    const p = products.find((x) => x.id === pid);
    if (!p) return;

    plus.textContent = "✓";
    plus.classList.add("added");
    addToBagById(pid);

    setTimeout(() => {
      plus.textContent = "+";
      plus.classList.remove("added");
    }, 2000);
  }
}

renderProducts();

// ─── TESTIMONIALS (si existen) ────────────────────────────────────────
const tGrid = document.getElementById("testimonialsGrid");
if (tGrid && typeof testimonials !== "undefined") {
  testimonials.forEach((t) => {
    const card = document.createElement("div");
    card.className = "testimonial-card";
    card.innerHTML = `
      <div class="testimonial-stars">${renderStars(t.stars)}</div>
      <div class="testimonial-text">${t.text}</div>
      <div class="testimonial-author">
        <div class="author-avatar" style="background:${t.color}">${t.initials}</div>
        <div>
          <span class="author-name">${t.name}</span>
          <span class="author-title">${t.title}</span>
        </div>
      </div>
    `;
    tGrid.appendChild(card);
  });
}

// ─── STRIP CANVAS (opcional) ─────────────────────────────────────────
function drawStrip() {
  const canvas = document.getElementById("stripCanvas");
  if (!canvas) return;
  const W = canvas.offsetWidth;
  const H = canvas.offsetHeight;
  if (!W || !H) return;

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#070B14");
  bg.addColorStop(1, "#0A1B3A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const positions = [
    [0.5, 0.4],
    [0.3, 0.7],
    [0.75, 0.65],
    [0.6, 0.2],
  ];

  positions.forEach(([px, py]) => {
    const g = ctx.createRadialGradient(W * px, H * py, 0, W * px, H * py, W * 0.3);
    g.addColorStop(0, "rgba(94,215,255,0.22)");
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(W * px, H * py, W * 0.3, 0, Math.PI * 2);
    ctx.fill();
  });

  const cx = W * 0.52, cy = H * 0.46;
  const og = ctx.createRadialGradient(cx - W * 0.05, cy - H * 0.1, 0, cx, cy, W * 0.22);
  og.addColorStop(0, "rgba(94,215,255,0.95)");
  og.addColorStop(0.55, "rgba(47,109,224,0.9)");
  og.addColorStop(1, "rgba(10,27,58,0.65)");

  ctx.fillStyle = og;
  ctx.beginPath();
  ctx.arc(cx, cy, W * 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(94,215,255,0.18)";
  ctx.lineWidth = 1;
  [0.35, 0.45, 0.55].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, W * r, 0, Math.PI * 2);
    ctx.stroke();
  });

  for (let i = 0; i < 22; i++) {
    const sx = Math.random() * W;
    const sy = Math.random() * H;
    const ss = Math.random() * 2.2;
    ctx.fillStyle = `rgba(94,215,255,${Math.random() * 0.5 + 0.15})`;
    ctx.fillRect(sx, sy, ss, ss);
  }

  ctx.font = `300 ${W * 0.055}px "Cormorant Garamond", serif`;
  ctx.fillStyle = "rgba(94,215,255,0.18)";
  ctx.textAlign = "center";
  ctx.fillText("FORAN BEAUTY", cx, cy + W * 0.03);
}

window.addEventListener("load", () => setTimeout(drawStrip, 200));
window.addEventListener("resize", () => {
  clearTimeout(window.__rz);
  window.__rz = setTimeout(drawStrip, 250);
});

// ─── SCROLL ──────────────────────────────────────────────────────────
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    const target = document.getElementById("products-section");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
}

// Acciones extra
const stripBtn = document.getElementById("stripBtn");
if (stripBtn) stripBtn.addEventListener("click", () => showToast("Ritual exclusivo desbloqueado"));

const newsletterBtn = document.getElementById("newsletterBtn");
if (newsletterBtn) newsletterBtn.addEventListener("click", () => showToast("¡Listo! Revisa tu correo"));