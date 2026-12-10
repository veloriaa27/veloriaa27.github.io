const tombolHitung = document.querySelector(".penghitung");
const teksAngka = document.getElementById("angka");
const tombolReset = document.getElementById("tombol-reset");
const manikManik = document.querySelectorAll(".tasbih span");
const wadahTetesan = document.getElementById("tetesan-air");

// Ambil hitungan tersimpan kalau ada, kalau belum ada mulai dari 0
let hitungan = Number(localStorage.getItem("hitunganZikir")) || 0;
let indeksAktif = 2;
let jedaWaktuMs = 2500; // kecepatan jalan otomatis: 2000 ms = 2 detik sekali
let timerOtomatis = null;

function mainkanEfekAir() {
    if (!wadahTetesan) return;

    const tetes = document.createElement("span");
    tetes.className = "tetes-air";
    wadahTetesan.appendChild(tetes);

    // Beri riak lembut pada lingkaran penghitung
    tombolHitung.classList.remove("kena-air");
    void tombolHitung.offsetWidth; // reset animasi riak
    tombolHitung.classList.add("kena-air");

    // Hapus elemen tetesan setelah animasinya selesai
    tetes.addEventListener("animationend", () => {
        tetes.remove();
    });
}

function perbaruiTampilan() {
    teksAngka.textContent = hitungan;
    localStorage.setItem("hitunganZikir", hitungan);

    manikManik.forEach((butir) => butir.classList.remove("aktif"));
    manikManik[indeksAktif].classList.add("aktif");
}

function tambahSatu() {
    hitungan += 1;
    indeksAktif = (indeksAktif + 1) % manikManik.length;
    perbaruiTampilan();
    mainkanEfekAir();
}

function mulaiOtomatis() {
    if (timerOtomatis !== null) return;
    timerOtomatis = setInterval(tambahSatu, jedaWaktuMs);
}

// Tampilkan nilai awal saat halaman dibuka
perbaruiTampilan();

// Langsung jalan otomatis saat halaman dibuka
mulaiOtomatis();

// Tetap bisa diklik manual kalau mau menambah cepat
tombolHitung.addEventListener("click", tambahSatu);

// Tombol "Ulangi" mengembalikan hitungan ke 0
tombolReset.addEventListener("click", () => {
    hitungan = 0;
    indeksAktif = 2;
    perbaruiTampilan();
});