document.addEventListener("DOMContentLoaded", () => {
    let hmbButton = document.querySelector("header .hmb-button");
    let nav = document.querySelector("header nav");

    if (hmbButton && nav) {
        hmbButton.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            nav.classList.toggle("hidden");
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    let paginaActual = window.location.pathname.split("/").pop() || "index.html";
    let enlaces = document.querySelectorAll(".nav-links a, .sub-nav a");

    enlaces.forEach((enlace) => {
        let destino = enlace.getAttribute("href").replace("./", "");
        if (destino.toLowerCase() === paginaActual.toLowerCase()) {
            enlace.classList.add("activo");
            enlace.setAttribute("aria-current", "page");
        }
    });
});
