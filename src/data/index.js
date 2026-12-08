import dataPage from './pages/data.js';
import catalogoPage from './pages/catalogo.js';
import acercaNosotrosPage from './pages/acerca_nosotros.js';
import categoriasPage from './pages/categorias.js';
import productoPage from './pages/productos.js';

const getPageContext = (pagePath) => {
    let pageData = {};

    switch (pagePath) {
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

        default:
            break;
    }

    return {
        ...dataPage,
        ...pageData
    };
};

export default getPageContext;
