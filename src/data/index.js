import dataPage from './pages/data.js';
import inicioPage from './pages/inicio.js';
import catalogoPage from './pages/catalogo.js';
import acercaNosotrosPage from './pages/acerca_nosotros.js';
import categoriasPage from './pages/categorias.js';
import productoPage from './pages/productos.js';
import { preguntasData } from './pages/preguntas.js';
import { sucursalesData } from './pages/sucursales.js';

const getPageContext = (pagePath) => {
    let pageData = {};

    switch (pagePath) {
        case '/':
        case '/index.html':
            pageData = inicioPage;
            break;

        case '/catalogo.html':
            pageData = catalogoPage;
            break;

        case '/acerca_nosotros.html':
            pageData = acercaNosotrosPage;
            break;

        case '/categoria.html':
            pageData = categoriasPage(pagePath);
            break;

        case '/productos.html':
            pageData = productoPage;
            break;

        case '/PreguntasFrecuentes.html':
            pageData = preguntasData;
            break;

        case '/Sucursales.html':
            pageData = sucursalesData;
            break;

        default:
            break;
    }

    return {
        ...dataPage,
        ...pageData
    };
};

export default getPageContext;
