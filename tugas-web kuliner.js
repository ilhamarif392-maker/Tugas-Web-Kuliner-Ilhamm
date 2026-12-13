//====1. Data Makanan====//
const daftarMakanan = [
    {
        id: 1,
        nama: "Rendang",
        kategori: "Indonesia",
        asal: "Sumatra Barat, Indonesia",
        gambar: "https://nusantarafoodbiodiversity.org/api/files/recipes/gix21ekxrs9ec67/resep_rendang_daging_sapi_untuk_lebaran_gurih_dan_nikmat_8t7oxfg9i2.jpg",
        ringkasan: "Masakan daging bersantan dan rempah yang dimasak perlahan hingga kering dan kaya rasa.",
        penjelasan: "Rendang dimasak menggunakan santan kental serta campuran bawang merah, bawang putih, cabai, lengkuas, serai, dan daun kunyit. Proses pemasakan berjam-jam membuat bumbu meresap sempurna dan daging menjadi empuk.",
        bahan: ["Daging sapi", "Santan", "Lengkuas", "Serai", "Cabai merah", "Daun kunyit"],
        fakta: "Proses memasak rendang secara tradisional terbagi menjadi tiga tahap: gulai, kalio, lalu rendang sejati yang berwarna cokelat pekat."
    },
    {
        id: 2,
        nama: "Ramen",
        kategori: "Asia",
        asal: "Jepang",
        gambar: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
        ringkasan: "Mi kuah khas Jepang dengan kaldu gurih serta aneka topping seperti telur dan chashu.",
        penjelasan: "Ramen terdiri dari mi gandum kenyal yang disajikan dalam kuah kaldu (seperti shoyu, miso, atau tonkotsu) dan dilengkapi irisan daging, daun bawang, nori, serta telur setengah matang.",
        bahan: ["Mi ramen", "Kaldu tulang/sayur", "Telur rebus", "Daun bawang", "Rumput laut (nori)"],
        fakta: "Ramen berkembang pesat di Jepang pada awal abad ke-20 dan setiap daerah di Jepang memiliki ciri khas kuah tersendiri."
    },
    {
        id: 3,
        nama: "Spaghetti Balognese",
        kategori: "Barat",
        asal: "Bologna, Italia",
        gambar: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
        ringkasan: "Pasta panjang dari gandum durum yang disajikan dengan saus daging cincang dan tomat yang gurih.",
        penjelasan: "Hidangan pasta klasik asal Italia ini memadukan tekstur spaghetti yang kenyal (al dente) dengan saus ragù berbahan dasar daging sapi cincang, tomat, bawang bombay, wortel, dan rempah aromatik yang dimasak perlahan.",
        bahan: ["Pasta spaghetti", "Daging sapi cincang", "Saus tomat", "Bawang putih", "Bawang bombay", "Keju parmesan", "Minyak zaitun"],
        fakta: "Di kota asalnya, Bologna, saus daging ini sebenarnya lebih sering disajikan dengan pasta tagliatelle yang pipih ketimbang spaghetti."

    },
    {
        id: 4,
        nama: "Gudeg",
        kategori: "Indonesia",
        asal: "Yogyakarta, Indonesia",
        gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsagDX8YE_66k36mt9ze2QLSyBw_VdlIQgPY264bI7X4vZMCVJlOxpROc&s=10",
        ringkasan: "Olahan nangka muda bercita rasa manis-gurih yang dimasak lama dengan santan dan gula jawa.",
        penjelasan: "Gudeg dibuat dari nangka muda (gori) yang direbus bersama santan, gula aren, dan daun jati sehingga menghasilkan warna cokelat kemerahan yang khas. Biasanya disajikan dengan krecek, ayam, dan telur.",
        bahan: ["Nangka muda", "Santan", "Gula jawa", "Daun jati", "Sambal goreng krecek"],
        fakta: "Daun jati sering digunakan saat merebus gudeg untuk memberi warna cokelat alami sebelum santan ditambahkan.",
    },
    {
        id: 5,
        nama: "Burger",
        kategori: "Barat",
        asal: "Amerika Serikat",
        gambar: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        ringkasan: "Roti bun empuk berisi patty daging panggang, keju leleh, sayuran segar, dan saus gurih.",
        penjelasan: "Hidangan populer ini memadukan roti bun lembut dengan patty daging yang dipanggang hingga berkaramel, dilengkapi selada, tomat, bawang, keju, dan saus agar tiap gigitan terasa seimbang.",
        bahan: ["Roti burger bun", "Patty daging", "Keju cheddar", "Selada", "Tomat", "Bawang bombay", "Saus burger"],
        fakta: "Banyak sejarawan kuliner mengaitkan nama burger dengan kota Hamburg di Jerman, sebelum hidangan ini dipopulerkan secara luas di Amerika Serikat."
    },
    {
        id: 6,
        nama: "Rawon",
        kategori: "Indonesia",
        asal: "Jawa Timur, Indonesia",
        gambar: "https://assets.unileversolutions.com/recipes-v2/125611.jpg",
        ringkasan: "Sup daging sapi berkuah hitam pekat khas Jawa Timur dengan bumbu kluwek dan rempah aromatik.",
        penjelasan: "Rawon terkenal dengan warna kuahnya yang gelap dan rasa gurih-kaya rempah berkat penggunaan kluwek (keluak). Potongan daging sapi yang empuk dimasak perlahan bersama serai, daun jeruk, lengkuas, dan bawang, lalu umumnya disajikan dengan nasi hangat, tauge pendek, dan sambal.",
        bahan: ["Daging sapi", "Kluwek", "Bawang merah", "Bawang putih", "Serai", "Daun jeruk", "Lengkuas", "Kunyit", "Jahe", "Garam dan gula"],
        fakta: "Warna hitam khas kuah rawon berasal dari isi buah kluwek yang telah difermentasi dan diolah dengan tepat; jika belum matang atau kurang tepat pengolahannya, kluwek bisa terasa pahit."
    },
];
//====2.Ambil Elemen Dom Dengan Aman====//
const gridMakanan = document.getElementById("gridMakanan");
const filterGroup = document.getElementById("filterGroup");
const inputCari = document.getElementById("inputCari");
const modalOverlay = document.getElementById("modalOverlay");
const tombolTutup = document.getElementById("tombolTutup");
const modalGambar = document.getElementById("modalGambar");
const modalKategori = document.getElementById("modalKategori");
const modalJudul = document.getElementById("modalJudul");
const modalAsal = document.getElementById("modalAsal");
const modalPenjelasan = document.getElementById("modalPenjelasan");
const modalBahan = document.getElementById("modalBahan");
const modalFakta = document.getElementById("modalFakta");
let kategoriAktif = "Semua";
let kataKunci = "";
//====3.Tampilan Kartu Makanan====//
function renderMakanan() {
    if (!gridMakanan) return;
    const hasilFilter = daftarMakanan.filter((item) => {
        const cocokKategori =
        kategoriAktif === "Semua" || item.kategori === kategoriAktif;
        const daftarBahan = Array.isArray(item.bahan) ? item.bahan.join(" ") : "";
        const teksGabungan = `${item.nama} ${item.asal} ${item.ringkasan} ${daftarBahan}` .toLowerCase ();
        const cocokCari = teksGabungan.includes(kataKunci.toLowerCase());
        return cocokKategori && cocokCari;
    });
    if (hasilFilter.length === 0) {
        gridMakanan.innerHTML = `
        <div class="kosong">
        <P>Makanan yang kamu cari tidak ditemukan. Coba kata kunci atau kategori lain.</p>
        </div>
        `;
        return;
    }
    gridMakanan.innerHTML = hasilFilter
    .map(
        (item) => `
        <article class="kartu">
        <img src="${item.gambar}" alt="${item.nama}" class="kartu-gambar" />
        <div class="kartu-isi">
        <span class="badge">${item.kategori}</span>
        <h2 class="kartu-judul">${item.nama}</h2>
        <p class="kartu-asal">${item.asal}</p>
        <p class="kartu-ringkasan">${item.ringkasan}</p>
        <button type="button" class="tombol-detail" data-id="${item.id}">
        Baca Penjelasan
        </button>
        </div>
        </article>
        `
    )
    .join("");
}
//====4.Buka & Tutup Modal Detail====//
 function bukaModal(id) {
    const idAngka = Number(id);
    const  makanan = daftarMakanan.find((item) => item.id === idAngka);
    if (!makanan || !modalOverlay) return;
    if (modalGambar) {
        modalGambar.src = makanan.gambar;
        modalGambar.alt = makanan.nama;
    }
    if (modalKategori) modalKategori.textContent = makanan.kategori;
    if (modalJudul) modalJudul.textContent = makanan.nama;
    if (modalAsal) modalAsal.textContent = "Asal: " + makanan.asal;
    if (modalPenjelasan) modalPenjelasan.textContent = makanan.penjelasan;
    if (modalFakta) modalFakta.textContent = makanan.fakta;
    if (modalBahan) {
        const bahanAman = Array.isArray(makanan.bahan) ? makanan.bahan : [];
        modalBahan.innerHTML = bahanAman.map((bahan) => `<li>${bahan}</li>`).join("");
    }
    modalOverlay.classList.add("tampil");
 }
 function tutupModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("tampil");
 }
 //====5.Event Listener====//
 if (filterGroup) {
    filterGroup.addEventListener("click", (e) => {
        const tombol = e.target.closest(".filter-btn");
        if (!tombol) return;
        document
        .querySelectorAll(".filter-btn")
        .forEach((btn) => btn.classList.remove("aktif"));
        tombol.classList.add("aktif");
        kategoriAktif = tombol.dataset.kategori || "Semua";
        renderMakanan();
    });
 }
 if (gridMakanan) {
    gridMakanan.addEventListener("click", (e) => {
        const tombolDetail = e.target.closest(".tombol-detail");
        if (!tombolDetail) return;
        bukaModal(tombolDetail.dataset.id);
    });
 }
 if (inputCari) {
    inputCari.addEventListener("input", (e) => {
        kataKunci = e.target.value.trim();
        renderMakanan();
    });
 }
 if (tombolTutup) {
    tombolTutup.addEventListener("click", tutupModal);
 }
 if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
            tutupModal();
        }
    });
 }
 document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        tutupModal();
    }
 });
 // Jalankan Tampilan Awal //
 renderMakanan();