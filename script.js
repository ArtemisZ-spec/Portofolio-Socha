const NOMOR_WA = "6281237382690";

const kartuList = document.querySelectorAll(".kartu");
const tabs = document.querySelectorAll(".tab");
const kosong = document.getElementById("kosong");
const detail = document.getElementById("detail");

let kategori = "all";
let kata = "";
let kartuTerakhir = null;

/* ========== TFUnction gelap terang web========== */
const root = document.documentElement;
const tombolTema = document.getElementById("tema");
const mqGelap = window.matchMedia("(prefers-color-scheme: dark)");

function temaAktif() {
  return root.dataset.theme || (mqGelap.matches ? "dark" : "light");
}

function perbaruiTombol() {
  const gelap = temaAktif() === "dark";
  tombolTema.textContent = gelap ? "☀️" : "🌙";
  tombolTema.setAttribute("aria-label", gelap ? "Ganti ke tema terang" : "Ganti ke tema gelap");
}

try {
  const simpan = localStorage.getItem("tema");
  if (simpan === "dark" || simpan === "light") root.dataset.theme = simpan;
} catch (e) { /* storage tidak tersedia, ikut pengaturan perangkat */ }

tombolTema.onclick = () => {
  const baru = temaAktif() === "dark" ? "light" : "dark";
  root.dataset.theme = baru;
  try { localStorage.setItem("tema", baru); } catch (e) {}
  perbaruiTombol();
};
mqGelap.addEventListener("change", perbaruiTombol);
perbaruiTombol();

/* Misal gambarnya ilang tiba tiba gatau kemana */
document.querySelectorAll(".foto img").forEach(img => {
  const rusak = () => img.parentElement.classList.add("rusak");
  img.addEventListener("error", rusak);
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) rusak();
});

/* ========== function cari sama filter produk ========== */
function tampil() {
  let jumlah = 0;
  kartuList.forEach(kartu => {
    const nama = kartu.querySelector("h3").textContent.toLowerCase();
    const cocok =
      (kategori === "all" || kartu.dataset.kategori === kategori) &&
      nama.includes(kata);
    kartu.hidden = !cocok;
    if (cocok) jumlah++;
  });
  kosong.hidden = jumlah > 0;
}

tabs.forEach(tab => {
  tab.onclick = () => {
    tabs.forEach(t => t.setAttribute("aria-selected", t === tab));
    kategori = tab.dataset.kat;
    tampil();
  };
});

document.getElementById("cari").oninput = e => {
  kata = e.target.value.trim().toLowerCase();
  tampil();
};

/* ========== HALAMAN pas mencet produk revisi v4========== */
function buka(kartu) {
  kartuTerakhir = kartu;
  const nama = kartu.querySelector("h3").textContent;
  const harga = kartu.querySelector(".harga").textContent;
  const foto = kartu.querySelector("img").getAttribute("src");
  const fotoEl = document.getElementById("d-foto");

  fotoEl.parentElement.classList.remove("rusak");
  fotoEl.onerror = () => fotoEl.parentElement.classList.add("rusak");
  fotoEl.src = foto;
  fotoEl.alt = nama;
  document.getElementById("d-nama").textContent = nama;
  document.getElementById("d-harga").textContent = harga;
  document.getElementById("d-kat").textContent =
    kartu.dataset.kategori === "pin" ? "Pin" : "Sticker";
  document.getElementById("d-desc").textContent = kartu.querySelector(".desc").textContent;

  const teks = "Halo Mas admin, aku mau pesan " + nama + " (" + harga + ").";
  document.getElementById("d-pesan").href =
    "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks);

  detail.classList.add("buka");
  detail.scrollTop = 0;
  document.body.style.overflow = "hidden";
  document.getElementById("balik").focus();
}

function tutup() {
  if (!detail.classList.contains("buka")) return;
  detail.classList.remove("buka");
  document.body.style.overflow = "";
  if (kartuTerakhir) kartuTerakhir.focus(); // fokus balik ke kartu yang tadi dibuka
}

kartuList.forEach(kartu => (kartu.onclick = () => buka(kartu)));
document.getElementById("balik").onclick = tutup;
document.addEventListener("keydown", e => {
  if (e.key === "Escape") tutup();
});

/* ========== LOGO GOYANG GOYAANGGG========== */
const logo = document.getElementById("logo");
logo.onclick = () => {
  logo.classList.remove("pop");
  void logo.offsetWidth;
  logo.classList.add("pop");
};
