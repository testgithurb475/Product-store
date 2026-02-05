function searchProduct() {

    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {

        let text = products[i].innerText.toLowerCase();

        if (text.includes(input)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }

    }
}

function filterCategory(category) {

    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {

        if (category === "all" || products[i].dataset.category === category) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }

    }
}

function toggleMode() {
    document.getElementById("body").classList.toggle("dark");
}
