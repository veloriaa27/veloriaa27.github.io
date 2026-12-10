const daftarZikir = [
    {
        id: "istighfar",
        nama: "Istighfar",
        tema: "tema-istighfar",
        gradienKartu: "linear-gradient(135deg, rgba(79, 70, 229, 0.35), rgba(147, 51, 234, 0.25))",
        arab: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
        latin: "Astaghfirullahal'adzim",
        arti: "Aku memohon ampun kepada Allah Yang Maha Agung"
    },
    {
        id: "subhanallah",
        nama: "Subhanallah",
        tema: "tema-subhanallah",
        gradienKartu: "linear-gradient(135deg, rgba(16, 185, 129, 0.32), rgba(8, 145, 178, 0.25))",
        arab: "سُبْحَانَ اللَّهِ",
        latin: "Subhanallah",
        arti: "Maha Suci Allah"
    },
    {
        id: "alhamdulillah",
        nama: "Alhamdulillah",
        tema: "tema-alhamdulillah",
        gradienKartu: "linear-gradient(135deg, rgba(217, 119, 6, 0.34), rgba(180, 83, 9, 0.24))",
        arab: "الْحَمْدُ لِلَّهِ",
        latin: "Alhamdulillah",
        arti: "Segala puji bagi Allah"
    },
    {
        id: "allahu-akbar",
        nama: "Allahu Akbar",
        tema: "tema-allahu-akbar",
        gradienKartu: "linear-gradient(135deg, rgba(225, 29, 72, 0.32), rgba(147, 51, 234, 0.24))",
        arab: "اللَّهُ أَكْبَرُ",
        latin: "Allahu Akbar",
        arti: "Allah Maha Besar"
    },
    {
        id: "tahlil",
        nama: "Tahlil",
        tema: "tema-tahlil",
        gradienKartu: "linear-gradient(135deg, rgba(2, 132, 199, 0.34), rgba(13, 148, 136, 0.24))",
        arab: "لَا إِلَٰهَ إِلَّا اللَّهُ",
        latin: "Laa ilaaha illallah",
        arti: "Tiada tuhan selain Allah"
    }
];

const layarPembuka = document.getElementById("layar-pembuka");
const layarMenu = document.getElementById("layar-menu");
const layarZikir = document.getElementById("layar-zikir");
const daftarKartuZikir = document.getElementById("daftar-kartu-zikir");

const tombolMulaiMasuk = document.getElementById("tombol-mulai-masuk");
const tombolKePembuka = document.getElementById("tombol-ke-pembuka");
const tombolGantiZikir = document.getElementById("tombol-ganti-zikir");
const tombolSuara = document.getElementById("tombol-suara");

const labelZikirAktif = document.getElementById("label-zikir-aktif");
const teksArab = document.getElementById("teks-arab");
const teksLatin = document.getElementById("teks-latin");
const teksArti = document.getElementById("teks-arti");

const tombolHitung = document.querySelector(".penghitung");
const teksAngka = document.getElementById("angka");
const tombolReset = document.getElementById("tombol-reset");
const tombolJeda = document.getElementById("tombol-jeda");
const manikManik = document.querySelectorAll(".tasbih span");
const wadahTetesan = document.getElementById("tetesan-air");

let indeksZikir = Number(localStorage.getItem("zikirAktif")) || 0;
let hitunganPerZikir = JSON.parse(localStorage.getItem("hitunganPerZikir") || "{}");
let suaraAktif = localStorage.getItem("suaraZikir") !== "off";
let indeksAktif = 2;
let jedaWaktuMs = 2000;
let timerOtomatis = null;
let sedangJalan = false;
let audioCtx = null;

function bunyiTetesanAir() {
    if (!suaraAktif) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const sekarang = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(520, sekarang);
    osc.frequency.exponentialRampToValueAtTime(980, sekarang + 0.09);

    gain.gain.setValueAtTime(0.001, sekarang);
    gain.gain.linearRampToValueAtTime(0.08, sekarang + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, sekarang + 0.14);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(sekarang);
    osc.stop(sekarang + 0.15);
}

function perbaruiTombolSuara() {
    if (!tombolSuara) return;
    if (suaraAktif) {
        tombolSuara.textContent = "Suara: On";
        tombolSuara.classList.remove("mati");
    } else {
        tombolSuara.textContent = "Suara: Off";
        tombolSuara.classList.add("mati");
    }
}

function terapkanTemaZikir(data) {
    document.body.className = data.tema;
}

function tampilkanLayar(target) {
    [layarPembuka, layarMenu, layarZikir].forEach((l) => l.classList.remove("aktif"));
    target.classList.add("aktif");

    if (target !== layarZikir) {
        hentikanOtomatis();
    }
}

function ambilHitunganZikir(idZikir) {
    return Number(hitunganPerZikir[idZikir]) || 0;
}

function simpanHitunganZikir(idZikir, nilai) {
    hitunganPerZikir[idZikir] = nilai;
    localStorage.setItem("hitunganPerZikir", JSON.stringify(hitunganPerZikir));
}

function perbaruiTombolJeda() {
    if (!tombolJeda) return;
    if (sedangJalan) {
        tombolJeda.textContent = "Jeda";
        tombolJeda.classList.remove("dijeda");
    } else {
        tombolJeda.textContent = "Lanjut";
        tombolJeda.classList.add("dijeda");
    }
}

function mainkanEfekAir() {
    if (!wadahTetesan) return;

    const tetes = document.createElement("span");
    tetes.className = "tetes-air";
    wadahTetesan.appendChild(tetes);

    tombolHitung.classList.remove("kena-air");
    void tombolHitung.offsetWidth;
    tombolHitung.classList.add("kena-air");

    bunyiTetesanAir();

    tetes.addEventListener("animationend", () => {
        tetes.remove();
    });
}

function perbaruiTampilan() {
    const data = daftarZikir[indeksZikir] || daftarZikir[0];
    const nilaiSaatIni = ambilHitunganZikir(data.id);

    if (labelZikirAktif) labelZikirAktif.textContent = data.nama;
    if (teksArab) teksArab.textContent = data.arab;
    if (teksLatin) teksLatin.textContent = data.latin;
    if (teksArti) teksArti.textContent = data.arti;
    if (teksAngka) teksAngka.textContent = nilaiSaatIni;

    manikManik.forEach((butir) => butir.classList.remove("aktif"));
    manikManik[indeksAktif].classList.add("aktif");
}

function tambahSatu() {
    const data = daftarZikir[indeksZikir] || daftarZikir[0];
    const nilaiBaru = ambilHitunganZikir(data.id) + 1;
    simpanHitunganZikir(data.id, nilaiBaru);
    indeksAktif = (indeksAktif + 1) % manikManik.length;
    perbaruiTampilan();
    mainkanEfekAir();
}

function mulaiOtomatis() {
    if (timerOtomatis !== null) return;
    sedangJalan = true;
    perbaruiTombolJeda();
    timerOtomatis = setInterval(tambahSatu, jedaWaktuMs);
}

function hentikanOtomatis() {
    clearInterval(timerOtomatis);
    timerOtomatis = null;
    sedangJalan = false;
    perbaruiTombolJeda();
}

function pilihZikir(indeks) {
    indeksZikir = indeks;
    localStorage.setItem("zikirAktif", indeksZikir);
    const data = daftarZikir[indeksZikir];
    terapkanTemaZikir(data);
    perbaruiTampilan();
    tampilkanLayar(layarZikir);
    mulaiOtomatis();
}

function buatKartuMenu() {
    daftarKartuZikir.innerHTML = "";
    daftarZikir.forEach((item, idx) => {
        const kartu = document.createElement("button");
        kartu.type = "button";
        kartu.className = "kartu-zikir";
        kartu.style.background = item.gradienKartu;
        kartu.innerHTML = `
            <div>
                <span class="nama-zikir">${item.nama}</span>
                <span class="cuplikan-arti">${item.arti}</span>
            </div>
            <span class="arab-kecil">${item.arab}</span>
        `;
        kartu.addEventListener("click", () => pilihZikir(idx));
        daftarKartuZikir.appendChild(kartu);
    });
}

tombolMulaiMasuk.addEventListener("click", () => {
    document.body.className = "";
    tampilkanLayar(layarMenu);
});

tombolKePembuka.addEventListener("click", () => {
    document.body.className = "tema-pembuka";
    tampilkanLayar(layarPembuka);
});

tombolGantiZikir.addEventListener("click", () => {
    document.body.className = "";
    tampilkanLayar(layarMenu);
});

tombolSuara.addEventListener("click", () => {
    suaraAktif = !suaraAktif;
    localStorage.setItem("suaraZikir", suaraAktif ? "on" : "off");
    perbaruiTombolSuara();
    if (suaraAktif) {
        bunyiTetesanAir();
    }
});

tombolHitung.addEventListener("click", tambahSatu);

tombolJeda.addEventListener("click", () => {
    if (sedangJalan) {
        hentikanOtomatis();
    } else {
        mulaiOtomatis();
    }
});

tombolReset.addEventListener("click", () => {
    const data = daftarZikir[indeksZikir] || daftarZikir[0];
    simpanHitunganZikir(data.id, 0);
    indeksAktif = 2;
    perbaruiTampilan();
});

perbaruiTombolSuara();
buatKartuMenu();
tampilkanLayar(layarPembuka);