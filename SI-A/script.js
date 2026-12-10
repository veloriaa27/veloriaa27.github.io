const tombol = document.getElementById("tombol");
const intro = document.getElementById("introduction");

const gantiIntro = function() {
    intro.textContent = "HAII AKU RIAMA PEBRIANI HUSWANDARI!";
}

tombol.addEventListener("click", gantiIntro);