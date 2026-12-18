// Nomor WhatsApp Official UBINKU
const WA_NUMBER = "62895380866252";

// Data Katalog Produk Granit & Keramik
const products = [
  {
    id: 1,
    name: "Calacatta Gold Imperial",
    category: "granit",
    categoryLabel: "Granit Lantai",
    size: "60x60 cm",
    coverage: "1.44 m² / dus (4 pcs)",
    finish: "Super Glossy",
    price: "Rp 185.000",
    unit: "/ dus",
    badge: "Best Seller",
    desc: "Granit motif marmer putih urat emas mewah dengan kilap cermin tinggi, cocok untuk ruang tamu dan lobi.",
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Nero Marquina Noir",
    category: "granit",
    categoryLabel: "Granit Lantai",
    size: "80x80 cm",
    coverage: "1.92 m² / dus (3 pcs)",
    finish: "Polished Glazed",
    price: "Rp 295.000",
    unit: "/ dus",
    badge: "Luxury Series",
    desc: "Granit hitam pekat berurat putih elegan ukuran besar 80x80 cm untuk tampilan lantai minim nat.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Nordic Oak Natural Wood",
    category: "kayu",
    categoryLabel: "Motif Kayu",
    size: "15x60 cm",
    coverage: "0.90 m² / dus (10 pcs)",
    finish: "Matte Wood Texture",
    price: "Rp 145.000",
    unit: "/ dus",
    badge: "Favorit Villa",
    desc: "Tekstur serat kayu alami yang hangat, tahan air, anti rayap, ideal untuk kamar tidur dan teras.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Carrara Bevel Subway",
    category: "dinding",
    categoryLabel: "Keramik Dinding",
    size: "30x60 cm",
    coverage: "1.08 m² / dus (6 pcs)",
    finish: "Glossy Emboss",
    price: "Rp 115.000",
    unit: "/ dus",
    badge: "Dapur & Cafe",
    desc: "Keramik dinding motif bata marmer bevel yang mudah dibersihkan dari cipratan minyak dapur.",
    image:
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Pietra Grey Slate Stone",
    category: "kamar-mandi",
    categoryLabel: "Anti-Slip",
    size: "40x40 cm",
    coverage: "0.96 m² / dus (6 pcs)",
    finish: "Rough Anti-Slip R11",
    price: "Rp 98.000",
    unit: "/ dus",
    badge: "Aman & Kesat",
    desc: "Permukaan bertekstur batu alam anti-licin saat basah, aman untuk kamar mandi anak maupun lansia.",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Cream Travertine Classic",
    category: "granit",
    categoryLabel: "Granit Lantai",
    size: "60x60 cm",
    coverage: "1.44 m² / dus (4 pcs)",
    finish: "Satin / Semi-Matte",
    price: "Rp 168.000",
    unit: "/ dus",
    badge: "Warm Tone",
    desc: "Warna krem lembut dengan permukaan satin halus yang tidak menyilaukan mata dan nyaman dipijak.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
  },
];

let currentCategory = "all";
let currentSearch = "";

const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("product-search");
const emptyState = document.getElementById("catalog-empty");

function renderProducts() {
  const q = currentSearch.toLowerCase().trim();
  const filtered = products.filter((item) => {
    const matchCat = currentCategory === "all" || item.category === currentCategory;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.size.toLowerCase().includes(q) ||
      item.finish.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  productGrid.innerHTML = filtered
    .map((item) => {
      const waText = encodeURIComponent(
        `Halo UBINKU, saya tertarik dengan produk:
• Nama: ${item.name}
• Ukuran: ${item.size} (${item.finish})
• Harga Katalog: ${item.price} ${item.unit}

Apakah stoknya tersedia?`
      );

      return `
        <article class="product-card-anim bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
          <div>
            <!-- Thumbnail -->
            <div class="relative aspect-[4/3] overflow-hidden bg-stone-200">
              <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onerror="this.src='https://placehold.co/600x450/292524/d97706?text=${encodeURIComponent(item.name)}'"
              />
              <div class="absolute top-3 left-3 flex gap-2">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-stone-900/85 text-white backdrop-blur-sm">
                  ${item.categoryLabel}
                </span>
              </div>
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500 text-stone-950 shadow">
                ${item.badge}
              </span>
            </div>

            <!-- Detail -->
            <div class="p-4 sm:p-6">
              <h3 class="text-base sm:text-lg font-bold text-stone-900 group-hover:text-amber-700 transition-colors mb-2.5">
                ${item.name}
              </h3>

              <div class="space-y-1.5 text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
                <div class="flex justify-between gap-2">
                  <span class="text-stone-400">Ukuran:</span>
                  <span class="font-semibold text-stone-800 text-right">${item.size}</span>
                </div>
                <div class="flex justify-between gap-2">
                  <span class="text-stone-400">Finishing:</span>
                  <span class="font-semibold text-stone-800 text-right">${item.finish}</span>
                </div>
                <div class="flex justify-between gap-2">
                  <span class="text-stone-400">Isi Kemasan:</span>
                  <span class="font-semibold text-stone-800 text-right">${item.coverage}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Price & CTA -->
          <div class="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 flex items-center justify-between gap-2.5 border-t border-stone-100">
            <div>
              <span class="block text-[11px] text-stone-400">Estimasi Harga</span>
              <strong class="text-base sm:text-lg font-extrabold text-stone-900">${item.price}</strong>
              <span class="text-xs text-stone-500">${item.unit}</span>
            </div>

            <div class="flex items-center gap-1.5">
              <button
                type="button"
                data-detail-id="${item.id}"
                aria-label="Detail ${item.name}"
                class="btn-quick-view p-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors"
              >
                <i data-feather="eye" class="w-4 h-4"></i>
              </button>

              <a
                href="https://wa.me/${WA_NUMBER}?text=${waText}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-amber-600 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                <i data-feather="message-circle" class="w-4 h-4"></i>
                <span>Pesan WA</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".btn-quick-view").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-detail-id"));
      openProductModal(id);
    });
  });

  if (typeof feather !== "undefined") {
    feather.replace();
  }
}

// Filter Kategori
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("bg-stone-900", "text-white", "shadow-md");
      b.classList.add("bg-white", "text-stone-700", "border", "border-stone-200");
    });
    btn.classList.remove("bg-white", "text-stone-700", "border", "border-stone-200");
    btn.classList.add("bg-stone-900", "text-white", "shadow-md");

    currentCategory = btn.dataset.filter;
    renderProducts();
  });
});

// Pencarian Katalog
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value;
    renderProducts();
  });
}

// Quick View Modal untuk HP & Desktop
const modalEl = document.getElementById("product-modal");
const modalBody = document.getElementById("product-modal-body");
const closeModalBtn = document.getElementById("close-product-modal");

function openProductModal(productId) {
  const item = products.find((p) => p.id === productId);
  if (!item || !modalEl) return;

  const waText = encodeURIComponent(
    `Halo UBINKU, saya ingin tanya stok & foto asli untuk:
• ${item.name} (${item.size})
• Finishing: ${item.finish}`
  );

  modalBody.innerHTML = `
    <div class="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone-200 mb-4">
      <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
    </div>
    <div class="flex items-center justify-between gap-2 mb-2">
      <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">${item.categoryLabel}</span>
      <span class="text-xs font-bold text-stone-500">${item.badge}</span>
    </div>
    <h3 class="font-serif text-2xl font-bold text-stone-900 mb-2">${item.name}</h3>
    <p class="text-sm text-stone-600 leading-relaxed mb-4">${item.desc}</p>
    <div class="grid grid-cols-2 gap-2.5 text-xs bg-stone-50 p-3.5 rounded-xl border border-stone-200 mb-5">
      <div><span class="text-stone-400 block">Ukuran</span><strong class="text-stone-900">${item.size}</strong></div>
      <div><span class="text-stone-400 block">Finishing</span><strong class="text-stone-900">${item.finish}</strong></div>
      <div><span class="text-stone-400 block">Isi per Dus</span><strong class="text-stone-900">${item.coverage}</strong></div>
      <div><span class="text-stone-400 block">Estimasi Harga</span><strong class="text-amber-700">${item.price} ${item.unit}</strong></div>
    </div>
    <a
      href="https://wa.me/${WA_NUMBER}?text=${waText}"
      target="_blank"
      rel="noopener noreferrer"
      class="w-full inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-bold py-3.5 px-5 rounded-xl shadow-lg"
    >
      <i data-feather="message-circle" class="w-5 h-5"></i>
      <span>Tanya Stok &amp; Foto Asli via WA</span>
    </a>
  `;

  modalEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (typeof feather !== "undefined") feather.replace();
}

function closeProductModal() {
  if (!modalEl) return;
  modalEl.classList.add("hidden");
  document.body.style.overflow = "";
}

if (closeModalBtn) closeModalBtn.addEventListener("click", closeProductModal);
if (modalEl) {
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeProductModal();
  });
}

// ================= KALKULATOR KEBUTUHAN GRANIT =================
const inputPanjang = document.getElementById("calc-panjang");
const inputLebar = document.getElementById("calc-lebar");
const selectUkuran = document.getElementById("calc-ukuran");
const checkWastage = document.getElementById("calc-wastage");

const resLuasBersih = document.getElementById("res-luas-bersih");
const resLuasTotal = document.getElementById("res-luas-total");
const resTotalDus = document.getElementById("res-total-dus");
const btnSendCalcWa = document.getElementById("btn-send-calc-wa");

function calculateTiles() {
  const p = parseFloat(inputPanjang.value) || 0;
  const l = parseFloat(inputLebar.value) || 0;
  const rawVal = selectUkuran.value;
  const coveragePerBox = parseFloat(rawVal) || 1.44;
  const addWastage = checkWastage.checked;

  const luasBersih = p * l;
  const luasTotal = addWastage ? luasBersih * 1.1 : luasBersih;
  const totalDus = luasTotal > 0 ? Math.ceil(luasTotal / coveragePerBox) : 0;

  resLuasBersih.textContent = `${luasBersih.toFixed(2)} m²`;
  resLuasTotal.textContent = `${luasTotal.toFixed(2)} m²`;
  resTotalDus.textContent = totalDus;

  return { p, l, luasBersih, luasTotal, totalDus, addWastage };
}

[inputPanjang, inputLebar, selectUkuran, checkWastage].forEach((el) => {
  el.addEventListener("input", calculateTiles);
  el.addEventListener("change", calculateTiles);
});

btnSendCalcWa.addEventListener("click", () => {
  const calc = calculateTiles();
  const selectedOption = selectUkuran.options[selectUkuran.selectedIndex];
  const ukuranLabel = selectedOption.getAttribute("data-label") || selectedOption.text;

  const message = encodeURIComponent(
    `Halo UBINKU, saya baru menghitung estimasi kebutuhan ruangan di website:

` +
      `• Ukuran Ruangan: ${calc.p} m x ${calc.l} m (${calc.luasBersih.toFixed(2)} m²)
` +
      `• Tipe Ukuran: ${ukuranLabel}
` +
      `• Cadangan Potong 10%: ${calc.addWastage ? "Ya" : "Tidak"}
` +
      `• Estimasi Kebutuhan: *${calc.totalDus} Dus*

` +
      `Mohon rekomendasi motif & penawaran harganya ya.`
  );

  window.open(`https://wa.me/${WA_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
});

// ================= HAMBURGER MENU MOBILE =================
const hamburgerBtn = document.getElementById("hamburger-menu");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

function setMobileMenu(open) {
  mobileMenu.classList.toggle("hidden", !open);
  hamburgerBtn.setAttribute("aria-expanded", String(open));
  hamburgerBtn.setAttribute("aria-label", open ? "Tutup Menu Navigasi" : "Buka Menu Navigasi");
}

hamburgerBtn.addEventListener("click", () => {
  const isClosed = mobileMenu.classList.contains("hidden");
  setMobileMenu(isClosed);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu && !mobileMenu.classList.contains("hidden")) {
    setMobileMenu(false);
    hamburgerBtn.focus();
  }
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

// Tutup menu jika klik di luar navbar pada HP
document.addEventListener("click", (e) => {
  const navbar = document.getElementById("navbar");
  if (navbar && !navbar.contains(e.target) && !mobileMenu.classList.contains("hidden")) {
    setMobileMenu(false);
  }
});

// ================= FORM PEMESANAN KE WHATSAPP =================
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nomor = document.getElementById("nomor").value.trim();
  const lokasi = document.getElementById("lokasi").value.trim();
  const jenisProduk = document.getElementById("jenisProduk").value;
  const pesan = document.getElementById("pesan").value.trim();

  const waMessage = encodeURIComponent(
    `Halo UBINKU, saya ingin cek stok & pemesanan:

` +
      `• Nama: ${nama}
` +
      `• No. WA: ${nomor}
` +
      `• Lokasi Kirim: ${lokasi}
` +
      `• Kategori: ${jenisProduk}
` +
      `• Detail Kebutuhan:
${pesan}`
  );

  window.open(`https://wa.me/${WA_NUMBER}?text=${waMessage}`, "_blank", "noopener,noreferrer");
});

// Inisialisasi awal saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  calculateTiles();
  if (typeof feather !== "undefined") {
    feather.replace();
  }
});
