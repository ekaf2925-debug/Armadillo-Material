/*
  ARMADILLO SPRINGBED — CONTENT CONFIGURATION
  --------------------------------------------
  Edit the data below to change names, photos, descriptions and contact details.
  No need to modify the HTML structure.
*/

const CONTACT = {
  whatsapp: "+62 821-4604-2778",       // digits only, country code included
  instagram: "armadillosignature",
  email: "Armadillosignature@gmail.com",
  address: "Surabaya, Jawa Timur, Indonesia"
};

const MATERIALS = {
  "Material Produksi": [
    ["Pocket Spring", "Busa dengan struktur padat untuk konstruksi kasur yang stabil.", "image/Pocket Spring.jpg"],
    ["Bonnell Spring", "Sistem pegas bonnell yang saling terhubung untuk dukungan yang kokoh.", "image/Bonnell Spring.jpg"],
    ["Rebonded Foam", "Pegas yang dibungkus secara individual untuk dukungan yang lebih adaptif.", "image/Rebonded Foam.jpg"],
    ["High Density Foam", "Busa padat dengan karakter support yang kuat dan stabil.", "image/Foam.jpg"],
    ["Memory Foam", "Foam pendukung dengan karakter kokoh untuk konstruksi kasur.", "image/Memory Foam.jpg"],
    ["Latex Foam", "Sistem pegas berukuran kecil untuk tambahan respons dan dukungan.", "image/Latex Foam.jpg"],
    ["Synthetic Latex Foam", "Busa high resilience dengan daya pantul dan respons yang baik.", "image/Synth Latex.jpg"]
  ]
};

const PROCESS = [
  ["01", "Persiapan Material", "Material diperiksa dan disiapkan sesuai konstruksi yang telah ditentukan.", "image/persiapan.jpg"],
  ["02", "Perakitan Lapisan", "Lapisan yang dipilih dirakit menjadi konstruksi kasur sesuai spesifikasi.", "image/perakitan.jpg"],
  ["03", "Finishing & Pemeriksaan", "Proses finishing, pemasangan cover dan pemeriksaan kualitas sebelum dikemas.", "image/finishing.jpg"],
  ["04", "Pengemasan & Pengiriman", "Produk dikemas agar aman dalam proses penanganan dan siap dikirim.", "image/Packing.png"]
];

const OEM = [
  ["Proyek OEM 01", "image/violini pack.jfif"],
  ["Proyek OEM 02", "image/violini pack.jfif"],
  ["Proyek OEM 03", "image/violini pack.jfif"]
];

const PRODUCTS = [
  ["Premium", "Armadillo Signature Custom", "Premium", "image/Armadillo signature fix.jpg"],
  ["Sub Premium", "Armadillo Soft Level", "Sub Premium", "image/Armadillo Soft.png"],
  ["Sub Premium", "Armadillo Medium Level", "Sub Premium", "image/Armadillo Medium.png"],
  ["Sub Premium", "Armadillo Firm Level", "Sub Premium", "image/Armadillo FIrm.png"],
  ["Regular", "Armadillo Giant Ice", "Regular", "image/1giant ice.webp"],
  ["Regular", "Armadillo Frost Ice", "Regular", "image/2frost.webp"],
  ["Regular", "Armadillo Orthopedic 2 Side", "Regular", "image/3orthopedic.webp"],
  ["Regular", "Armadillo Cloud", "Regular", "image/4cloud.webp"],
  ["Regular", "Armadillo Topper", "Regular", "image/5topper.webp"],
  ["Regular", "Armadillo Blue Ice Baby Bed", "Regular", "image/6baby bed.webp"],
  ["Regular", "Armadillo Wedge Pillow", "Regular", "image/wedge pilow.webp"]
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function renderMaterials() {
  const layers = Object.entries(MATERIALS);
  const descriptions = {
    "Material Produksi": "Pilihan material utama untuk membangun konstruksi kasur sesuai kebutuhan."
  };
  $("#materialsStack").innerHTML = layers.map(([layer, items], layerIndex) => `
    <section class="material-layer">
      <div class="material-layer-head">
        <div class="material-layer-title">
          
          <h3>${layer}</h3>
        </div>
        <p class="material-layer-description">${descriptions[layer] || ""}</p>
      </div>
      <div class="material-grid">
        ${items.map(([name, desc, img]) => `
          <article class="material-card" data-image="${img}" data-caption="${name}" title="${desc}">
            <img loading="lazy" src="${img}" alt="${name}">
            <div class="material-info">
              <small>${layer}</small><h3>${name}</h3>
            </div>
          </article>`).join("")}
      </div>
    </section>
  `).join("");

  $$("#materialsStack .material-card").forEach(card =>
    card.addEventListener("click", () => openLightbox(card.dataset.image, card.dataset.caption))
  );
}

function renderProcess() {
  $("#processGrid").innerHTML = PROCESS.map(([num,title,desc,img]) => `
    <article class="process-card">
      <img loading="lazy" src="${img}" alt="${title}">
      <div class="process-overlay"><span class="process-num">${num}</span><h3>${title}</h3><p>${desc}</p></div>
    </article>`).join("");
}

function renderOEM() {
  $("#oemGallery").innerHTML = OEM.map(([title,img]) => `<img loading="lazy" src="${img}" alt="${title}" data-image="${img}" data-caption="${title}">`).join("");
  $$("#oemGallery img").forEach(img => img.addEventListener("click", () => openLightbox(img.dataset.image, img.dataset.caption)));
}

function productCard([tier,name,label,img], featured=false) {
  return `
    <article class="product-card ${featured ? "featured" : ""}">
      <img loading="lazy" src="${img}" alt="${name}" data-image="${img}" data-caption="${name}">
      <div class="product-info">
        <small>${label}</small>
        <h3>${name}</h3>
        <p>Konstruksi & spesifikasi dapat disesuaikan</p>
      </div>
    </article>`;
}

function renderProducts() {
  const premium = PRODUCTS.filter(p => p[0] === "Premium");
  const subpremium = PRODUCTS.filter(p => p[0] === "Sub Premium");
  const regular = PRODUCTS.filter(p => p[0] === "Regular");

  $("#premiumGrid").innerHTML = premium.map(p => productCard(p, true)).join("");
  $("#subpremiumGrid").innerHTML = subpremium.map(p => productCard(p)).join("");
  $("#regularGrid").innerHTML = regular.map(p => productCard(p)).join("");

  $$("#collection .product-card img").forEach(img =>
    img.addEventListener("click", () => openLightbox(img.dataset.image, img.dataset.caption))
  );
}

function openLightbox(src, caption) {
  $("#lightboxImage").src = src; $("#lightboxCaption").textContent = caption;
  $("#lightbox").classList.add("open"); $("#lightbox").setAttribute("aria-hidden","false");
}
function closeLightbox() {
  $("#lightbox").classList.remove("open"); $("#lightbox").setAttribute("aria-hidden","true");
}
$("#lightbox").addEventListener("click", e => { if(e.target.id === "lightbox") closeLightbox(); });
$(".lightbox-close").addEventListener("click", closeLightbox);
document.addEventListener("keydown", e => { if(e.key === "Escape") closeLightbox(); });

$(".menu-btn").addEventListener("click", () => $(".mobile-nav").classList.toggle("open"));
$$(".mobile-nav a").forEach(a => a.addEventListener("click", () => $(".mobile-nav").classList.remove("open")));
$("#year").textContent = new Date().getFullYear();

renderMaterials(); renderProcess(); renderOEM(); renderProducts(); initContacts();
