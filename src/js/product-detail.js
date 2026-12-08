const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const products = document.querySelectorAll("[data-product-id]");

let found = false;

products.forEach(product => {
    const selected = product.dataset.productId === productId;

    product.hidden = !selected;

    if (selected) {
        found = true;
    }
});

document.getElementById("product-not-found").hidden = found;