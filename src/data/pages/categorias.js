const paginas = {
  "/categoria.html": {
    categorias: [
      {
        nombre: "Closets",
        imagen: "img/closet-romano.jpg",
        alt: "Closet de madera",
        descripcion: "Soluciones para organizar tu ropa y aprovechar tu espacio.",
        enlace: "catalogo.html#closets"
      },
      {
        nombre: "Camas",
        imagen: "img/litera-mixta-lujo.jpg",
        alt: "Cama tipo litera",
        descripcion: "Camas y muebles para completar tu dormitorio.",
        enlace: "catalogo.html#camas"
      },
      {
        nombre: "Armarios y gabinetes",
        imagen: "img/gabinete.jpg",
        alt: "Gabinete de madera",
        descripcion: "Muebles funcionales para guardar y organizar tus cosas.",
        enlace: "catalogo.html#gabinetes"
      },
      {
        nombre: "Chineros",
        imagen: "img/chinero-triple-hero.jpg",
        alt: "Chinero de madera",
        descripcion: "Espacio para guardar y exhibir tus piezas favoritas.",
        enlace: "catalogo.html#chineros"
      },
      {
        nombre: "Juegos de sala",
        imagen: "img/sala-lujo.jpg",
        alt: "Juego de sala",
        descripcion: "Opciones cómodas para compartir y descansar en casa.",
        enlace: "catalogo.html#salas"
      },
      {
        nombre: "Espejos y tocadores",
        imagen: "img/espejo-2torres.jpg",
        alt: "Espejo para dormitorio",
        descripcion: "Detalles prácticos y decorativos para tus espacios.",
        enlace: "catalogo.html#tocadores"
      },
      {
        nombre: "Cabeceras con Mesitas",
        imagen: "img/cabecera-kingsize.jpg",
        alt: "Cabecera con mesitas",
        descripcion: "Cabeceras para completar y organizar tu dormitorio.",
        enlace: "catalogo.html#cabeceras"
      },
      {
        nombre: "Centros de entretenimiento",
        imagen: "img/centro-moderno.jpg",
        alt: "Centro de entretenimiento moderno",
        descripcion: "Muebles para organizar y complementar tu área de televisión.",
        enlace: "catalogo.html#entretenimiento"
      },
      {
        nombre: "Juegos de comedor",
        imagen: "img/comedor-luisxv-lujo-6sillas.jpg",
        alt: "Juego de comedor",
        descripcion: "Comedores para compartir en familia y con amigos.",
        enlace: "catalogo.html#comedores"
      },
      {
        nombre: "Cómodas",
        imagen: "img/comoda-9gavetas-con-espejo.jpg",
        alt: "Cómoda con espejo",
        descripcion: "Espacio adicional para guardar y organizar tus pertenencias.",
        enlace: "catalogo.html#comodas"
      },
      {
        nombre: "Gaveteros",
        imagen: "img/gavetero-5gavetas.jpg",
        alt: "Gavetero de cinco gavetas",
        descripcion: "Gaveteros prácticos para mantener tus espacios organizados.",
        enlace: "catalogo.html#gaveteros"
      },
      {
        nombre: "Metales",
        imagen: "img/trastero-metal.jpg",
        alt: "Mueble metálico",
        descripcion: "Muebles metálicos resistentes para diferentes espacios.",
        enlace: "catalogo.html#metales"
      },
      {
        nombre: "Vanity",
        imagen: "img/vanity-mega.jpg",
        alt: "Vanity para dormitorio",
        descripcion: "Muebles de belleza con espacio para organizar tus accesorios.",
        enlace: "catalogo.html#vanity"
      },
      {
        nombre: "Varios",
        imagen: "img/mesa-pata-leon.jpg",
        alt: "Mueble de madera",
        descripcion: "Otros muebles y artículos disponibles para tu hogar.",
        enlace: "catalogo.html#varios"
      }
    ]
  }
};

export default function getPageContext(pagePath) {
  return paginas[pagePath] || {};
}