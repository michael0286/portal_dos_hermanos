<<<<<<< HEAD
import dataPage from './pages/data.js';
import catalogoPage from './pages/Catalogo.js';
import acercaNosotrosPage from './pages/Acerca_Nosotros.js';
=======
import dataPage from "./pages/data.js";
>>>>>>> cfff2e4302778161e3d211d2c28f5a2e619696c2

const getPageContext = (pagePath) => {
    console.log("Page Path to Provide:", pagePath);

    let pageData = {};

    switch (pagePath) {
        case '/Catalogo.html':
            pageData = catalogoPage;
            break;

        case '/Acerca_Nosotros.html':
            pageData = acercaNosotrosPage;
            break;

        default:
            pageData = dataPage;
            break;
    }

    console.log(
        "Data to Inject:",
        JSON.stringify(pageData, null, 2)
    );

    return pageData;
};

export default getPageContext;
