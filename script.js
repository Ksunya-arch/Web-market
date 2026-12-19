// ============================================
// БИЛЕТ: меняйте только этот блок
// ============================================
const shopTitle = "Книжный магазин";
const products = [
    { name: "Остров сокровищ", feature: "Переплёт: твёрдый", price: 450, image: "images/item1.jpg" },
    { name: "Белый Клык", feature: "Переплёт: мягкий", price: 320, image: "images/item2.jpg" },
    { name: "Дети капитана Гранта", feature: "Переплёт: твёрдый", price: 480, image: "images/item3.jpg" }
];
// ============================================

let currentCardIndex = 0;
let visibleProducts = [...products];

const titleEl = document.getElementById("shop-title");
const catalogList = document.getElementById("catalog-list");
const statusEl = document.getElementById("status");
const selectedInfo = document.getElementById("selected-info");
const catalogScreen = document.getElementById("catalog-screen");
const cardScreen = document.getElementById("card-screen");
const cardImage = document.getElementById("card-image");
const cardTitle = document.getElementById("card-title");
const cardFeature = document.getElementById("card-feature");
const cardPrice = document.getElementById("card-price");
const selectButton = document.getElementById("select-button");
const backButton = document.getElementById("back-button");
const searchInput = document.getElementById("search");

titleEl.textContent = shopTitle;

function updateCartInfo() {
    const saved = localStorage.getItem("selectedProduct");
    if (saved) {
        const data = JSON.parse(saved);
        selectedInfo.textContent = "В корзине: " + data.name + " — " + data.price + " ₽";
    } else {
        selectedInfo.textContent = "Корзина пуста";
    }
}

function renderCatalog(items) {
    catalogList.innerHTML = "";
    items.forEach((product) => {
        const realIndex = products.findIndex(p => p.name === product.name);
        const item = document.createElement("div");
        item.className = "product-item";
        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-thumb">
            <div class="product-info">
                <span class="product-name">${product.name}</span>
                <span class="product-price">${product.price} ₽</span>
            </div>
        `;
        item.addEventListener("click", () => openCard(realIndex));
        catalogList.appendChild(item);
    });

    if (items.length === 0) {
        statusEl.textContent = "Ничего не найдено";
    } else {
        statusEl.textContent = "Показано: " + items.length + " из " + products.length;
    }
}

function openCard(index) {
    currentCardIndex = index;
    const p = products[index];
    cardImage.src = p.image;
    cardImage.alt = p.name;
    cardTitle.textContent = p.name;
    cardFeature.textContent = p.feature;
    cardPrice.textContent = "Цена: " + p.price + " ₽";
    catalogScreen.classList.add("hidden");
    cardScreen.classList.remove("hidden");
}

function showCatalog() {
    cardScreen.classList.add("hidden");
    catalogScreen.classList.remove("hidden");
    updateCartInfo();
}

selectButton.addEventListener("click", () => {
    const p = products[currentCardIndex];
    localStorage.setItem("selectedProduct", JSON.stringify(p));
    showCatalog();
});

backButton.addEventListener("click", showCatalog);

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    visibleProducts = products.filter(p => p.name.toLowerCase().includes(query));
    renderCatalog(visibleProducts);
});

renderCatalog(products);
updateCartInfo();