const shopTitleEl = document.getElementById("shop-title-checkout");
const emptyBlock = document.getElementById("checkout-empty");
const form = document.getElementById("checkout-form");
const cartSummary = document.getElementById("cart-summary");
const cartItemInfo = document.getElementById("cart-item-info");
const clearCartButton = document.getElementById("clear-cart-button");
const deliverySelect = document.getElementById("delivery-type");
const addressGroup = document.getElementById("address-group");
const addressInput = document.getElementById("customer-address");
const quantityInput = document.getElementById("quantity");
const resultEl = document.getElementById("checkout-result");

let selectedProduct = null;

function loadCart() {
    const saved = localStorage.getItem("selectedProduct");
    selectedProduct = saved ? JSON.parse(saved) : null;

    if (selectedProduct) {
        shopTitleEl.textContent = "Оформление — " + selectedProduct.name;
        cartItemInfo.textContent = selectedProduct.name + " — " + selectedProduct.price + " ₽ (" + selectedProduct.feature + ")";
        form.classList.remove("hidden");
        cartSummary.classList.remove("hidden");
        emptyBlock.classList.add("hidden");
    } else {
        shopTitleEl.textContent = "Корзина пуста";
        form.classList.add("hidden");
        cartSummary.classList.add("hidden");
        emptyBlock.classList.remove("hidden");
    }
}

clearCartButton.addEventListener("click", () => {
    localStorage.removeItem("selectedProduct");
    loadCart();
});

deliverySelect.addEventListener("change", () => {
    const type = deliverySelect.value;
    if (type === "courier" || type === "post") {
        addressGroup.style.display = "block";
        addressInput.required = true;
    } else {
        addressGroup.style.display = "none";
        addressInput.required = false;
        addressInput.value = "";
    }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!selectedProduct) {
        showError("Корзина пуста.");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const delivery = deliverySelect.value;
    const quantity = Number(quantityInput.value);

    if (!name) { showError("Введите имя."); return; }
    if (!phone) { showError("Введите телефон."); return; }
    if (!delivery) { showError("Выберите способ доставки."); return; }
    if (delivery === "courier" || delivery === "post") {
        const addr = addressInput.value.trim();
        if (!addr) { showError("Введите адрес доставки."); return; }
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
        showError("Количество должно быть целым положительным числом.");
        return;
    }

    const deliveryCosts = { pickup: 0, courier: 300, post: 200 };
    const deliveryCost = deliveryCosts[delivery];
    const productTotal = selectedProduct.price * quantity;
    const grandTotal = productTotal + deliveryCost;

    const deliveryNames = {
        pickup: "Самовывоз",
        courier: "Курьер по городу",
        post: "Почта России"
    };

    resultEl.style.color = "#2E7D32";
    resultEl.textContent =
        "Заказ подтверждён!\n" +
        "Товар: " + selectedProduct.name + "\n" +
        "Количество: " + quantity + "\n" +
        "Стоимость товаров: " + productTotal + " ₽\n" +
        "Доставка: " + deliveryNames[delivery] + " (" + deliveryCost + " ₽)\n" +
        "Итого: " + grandTotal + " ₽";
});

function showError(message) {
    resultEl.style.color = "red";
    resultEl.textContent = message;
}

loadCart();