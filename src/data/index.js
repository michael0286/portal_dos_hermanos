import dataPage from "./pages/data.js";
import categoriasPage from "./pages/categorias.js";
import productoPage from "./pages/productos.js";
import catalogoPage from './pages/catalogo.js';


const getPageContext = (pagePath) => {
    console.log("Page Path to Provide:", pagePath);
    let pageData = {};
    pageData = dataPage;

    switch (pagePath) {
        case "/categoria.html":
            pageData = categoriasPage(pagePath);
            break;

        case "/productos.html":
            pageData = productoPage;
            break;

        case '/catalogo.html':
            pageData = catalogoPage;
            break;

        default:
            pageData = dataPage;
            break;
    }

    console.log(
        "Data to Inject:",
        JSON.stringify(
            pageData,
            null,
            2
        )
    );
    return pageData;
}

export default getPageContext;