import CabecerasPage from "./Catalogo/Cabeceras_Mesitas.js";
import CamasPage from "./Catalogo/Camas.js";
import ChineroPage from "./Catalogo/Chinero.js";
import ClosetsPage from "./Catalogo/Closets.js";
import ComedoresPage from "./Catalogo/Comedores.js";
import CentrosPage from "./Catalogo/Centros_Entretenimiento.js"
import ComodasPage from "./Catalogo/Comodas.js";
import GabinetesPage from "./Catalogo/Gabinetes.js";
import GaveterosPage from "./Catalogo/Gaveteros.js";
import MetalesPage from "./Catalogo/Metales.js";
import SalasPage from "./Catalogo/Salas.js";
import TocadoresPage from "./Catalogo/Tocadores.js";
import VanityPage from "./Catalogo/Vanity.js";
import VariosPage from "./Catalogo/Varios.js";

const categorias = [
  CabecerasPage,
  CentrosPage,
  CamasPage,
  ChineroPage,
  ClosetsPage,
  ComedoresPage,
  ComodasPage,
  GabinetesPage,
  GaveterosPage,
  MetalesPage,
  SalasPage,
  TocadoresPage,
  VanityPage,
  VariosPage
];

function crearId(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function obtenerEspecificaciones(categoria) {
  const nombre = categoria.toLowerCase();

  if (nombre.includes("cama") || nombre.includes("cabecera")) {
    return {
      medidas: "1.90 m largo × 1.40 m ancho × 1.20 m alto",
      material: "Madera procesada con acabado protector",
      colores: ["Café", "Blanco", "Negro"]
    };
  }

  if (nombre.includes("closet") || nombre.includes("chinero")) {
    return {
      medidas: "1.80 m alto × 1.50 m ancho × 0.45 m fondo",
      material: "Madera procesada con acabado protector",
      colores: ["Café", "Nogal", "Blanco"]
    };
  }

  if (nombre.includes("espejo") || nombre.includes("tocador") || nombre.includes("vanity")) {
    return {
      medidas: "1.50 m alto × 1.00 m ancho × 0.40 m fondo",
      material: "Madera procesada con espejo integrado",
      colores: ["Blanco", "Café", "Negro"]
    };
  }

  if (nombre.includes("sala")) {
    return {
      medidas: "Sofá: 1.80 m largo × 0.85 m alto",
      material: "Estructura de madera con tapizado de tela",
      colores: ["Café", "Gris", "Vino"]
    };
  }

  if (nombre.includes("comedor")) {
    return {
      medidas: "Mesa: 1.50 m largo × 0.90 m ancho × 0.80 m alto",
      material: "Madera procesada con acabado protector",
      colores: ["Café", "Nogal", "Blanco"]
    };
  }

  if (nombre.includes("metal")) {
    return {
      medidas: "1.80 m alto × 0.90 m ancho × 0.40 m fondo",
      material: "Metal reforzado con pintura horneada",
      colores: ["Negro", "Blanco", "Gris"]
    };
  }

  return {
    medidas: "1.80 m alto × 1.20 m ancho × 0.45 m fondo",
    material: "Madera procesada con acabado protector",
    colores: ["Café", "Nogal", "Blanco"]
  };
}

const productos = categorias.flatMap((categoria) =>
  (categoria.products || []).map((producto) => ({
    id: crearId(producto.title),
    nombre: producto.title,
    categoria: categoria.title,
    imagen: producto.image,
    alt: producto.alt,
    descripcion: `Producto de la categoría ${categoria.title}.`,
    financiamiento: producto.description || [],
    precioContado: (producto.price || "").replace(/^Contado:\s*/i, ""),
    ...obtenerEspecificaciones(categoria.title),
    nota: producto.note || ""
  }))
);

const productoPage = {
  productos
};

export default productoPage;