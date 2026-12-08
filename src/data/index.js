import dataPage from './pages/data.js';
import catalogoPage from './pages/catalogo.js';
import acercaNosotrosPage from './pages/acerca_nosotros.js';

const getPageContext = (pagePath) => {
    let pageData = {};

    switch (pagePath) {
        case '/catalogo.html':
            pageData = catalogoPage;
            break;

        case '/acerca_nosotros.html':
            pageData = acercaNosotrosPage;
            break;

        default:
            pageData = dataPage;
            break;
    }

    return {
        ...dataPage,
        ...pageData
    };
};

export default getPageContext;