import dataPage from "./pages/data";

const getPageContext = (pagePath)=>{
    console.log("Page Path to Provide:", pagePath);
    let pageData = {};
    pageData = dataPage;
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