/* =============================================
                INICIALIZACIÓN
============================================= */
function init() {
    colores();          // Punto 1
    banner();           // Punto 2
    hora();             // Punto 3
    activarFestivas();  // Punto 4
    activarRedes();     // Punto 5
}

/* =============================================
        1. COLORES DEL TÍTULO
============================================= */
function colores() {
    const titulo = document.getElementById("titulo");

    setInterval(() => {
        const r = Math.floor(Math.random() * 124);
        const g = Math.floor(Math.random() * 124);
        const b = Math.floor(Math.random() * 124);

        titulo.style.color = `rgb(${r}, ${g}, ${b})`;
    }, 1000);
}

/* =============================================
        2. BANNER CAMBIANTE
============================================= */
let banners = [
    "img/banner1.jpg",
    "img/banner2.jpg",
    "img/banner3.jpg"
];

let indice = 0;

function banner() {
    const imagen = document.getElementById("banner");

    setInterval(() => {
        indice = (indice + 1) % banners.length;
        imagen.src = banners[indice];
    }, 1000);
}

/* =============================================
        3. RELOJ DIGITAL
============================================= */
function hora() {
    const reloj = document.getElementById("tiempo");

    setInterval(() => {
        const f = new Date();

        let h = f.getHours() < 10 ? "0" + f.getHours() : f.getHours();
        let m = f.getMinutes() < 10 ? "0" + f.getMinutes() : f.getMinutes();
        let s = f.getSeconds() < 10 ? "0" + f.getSeconds() : f.getSeconds();

        reloj.textContent = `${h}:${m}:${s}`;
    }, 1000);
}

/* =============================================
        4. IMÁGENES FESTIVAS (UNA SOLA FUNCIÓN)
============================================= */
function activarFestivas() {
    const imagenes = document.querySelectorAll(".festiva-img");

    imagenes.forEach(img => {
        img.addEventListener("click", () => {

            // Obtiene la CAJA correspondiente a ESA imagen
            const caja = img.parentElement.querySelector(".caja-info");

            // La muestra
            caja.style.display = "block";

            // La oculta en 3 segundos
            setTimeout(() => {
                caja.style.display = "none";
            }, 3000);
        });
    });
}

/* =============================================
        5. REDES SOCIALES (HOVER)
============================================= */
function activarRedes() {
    const redes = document.querySelectorAll(".social-icon");

    redes.forEach(icono => {

        icono.onmouseover = () => {
            icono.style.border = "2px solid blue";
            icono.style.borderRadius = "5px";
        };

        icono.onmouseout = () => {
            icono.style.border = "none";
        };
    });
}
