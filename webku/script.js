const tombolHitung = document.querySelector(".penghitung");
const teksAngka = document.getElementById("angka");
const tombolReset = document.getElementById("tombol-reset");
const manikManik = document.querySelectorAll(".tasbih span");

// Ambil hitungan tersimpan kalau ada, kalau belum ada mulai dari 0
let hitungan = Number(localStorage.getItem("hitunganZikir")) || 0;
let indeksAktif = 2;

function perbaruiTampilan() {
    teksAngka.textContent = hitungan;
    localStorage.setItem("hitunganZikir", hitungan);

    manikManik.forEach((butir) => butir.classList.remove("aktif"));
    manikManik[indeksAktif].classList.add("aktif");
}

// Tampilkan nilai awal saat halaman dibuka
perbaruiTampilan();

tombolHitung.addEventListener("click", () => {
    hitungan += 1;
    indeksAktif = (indeksAktif + 1) % manikManik.length;
    perbaruiTampilan();
});

tombolReset.addEventListener("click", () => {
    hitungan = 0;
    indeksAktif = 2;
    perbaruiTampilan();
});