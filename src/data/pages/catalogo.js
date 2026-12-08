import ChineroPage from './Catalogo/Chinero.js';
import GabinetesPage from './Catalogo/Gabinetes.js';
import ClosetsPage from './Catalogo/Closets.js';
import VanityPage from './Catalogo/Vanity.js';
import TocadoresPage from './Catalogo/Tocadores.js';
import ComodasPage from './Catalogo/Comodas.js';
import GaveterosPage from './Catalogo/Gaveteros.js';
import CabecerasPage from './Catalogo/Cabeceras_Mesitas.js';
import CamasPage from './Catalogo/Camas.js';
import CentrosPage from './Catalogo/Centros_Entretenimiento.js';
import ComedoresPage from './Catalogo/Comedores.js';
import SalasPage from './Catalogo/Salas.js';
import MetalesPage from './Catalogo/Metales.js';
import VariosPage from './Catalogo/Varios.js';

const categories = [
    ChineroPage,
    GabinetesPage,
    ClosetsPage,
    VanityPage,
    TocadoresPage,
    ComodasPage,
    GaveterosPage,
    CabecerasPage,
    CamasPage,
    CentrosPage,
    ComedoresPage,
    SalasPage,
    MetalesPage,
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

const catalogoPage = {
    title: "Catálogo de Precios 2026 | C2H Comercial Los 2 Hermanos",
    description: "Explora nuestro catálogo de muebles y artículos para el hogar, con precios de contado y opciones de financiamiento.",
    heading: "Catálogo de Precios 2026",
    subtitle: "Encuentra los muebles ideales para tu hogar. Explora nuestra variedad de productos y descubre nuestros planes de financiamiento.",

    categories: categories.map(category => ({
        ...category,
        products: category.products.map(product => ({
            ...product,
            id: crearId(product.title)
        }))
    })),

    productCount: categories.reduce(
        (total, category) => total + category.products.length, 0
    )
};

export default catalogoPage;