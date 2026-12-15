
const productsGrid = document.getElementById("productsGrid");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartFooter = document.getElementById("cartFooter");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const checkoutForm = document.getElementById("checkoutForm");
const toast = document.getElementById("toast");

let products = [];
let cart = JSON.parse(localStorage.getItem("store_cart") || "[]");
let currentCategory = "All";
let searchQuery = "";

function formatPrice(price) {
    return "$" + Number(price).toFixed(2);
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

async function apiRequest(url, options = {}) {
    const response = await fetch("/api" + url, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Request failed");
    }

    return data;
}

// LOAD PRODUCTS FROM DATABASE
async function loadProducts() {
    try {
        const data = await apiRequest("/products");

        products = data.products;

        renderProducts();
        updateCartUI();

    } catch (error) {
        productsGrid.textContent =
            "Could not load products. Start the Python server.";

        console.error(error);
    }
}

// DISPLAY PRODUCTS
function renderProducts() {
    const filtered = products.filter(product => {
        const categoryMatch =
            currentCategory === "All" ||
            product.category === currentCategory;

        const query = searchQuery.toLowerCase();

        const searchMatch =
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return categoryMatch && searchMatch;
    });

    productsGrid.replaceChildren();

    if (filtered.length === 0) {
        productsGrid.textContent = "No products found.";
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.className = "product-img";
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = product.category;

        const title = document.createElement("h3");
        title.className = "product-title";
        title.textContent = product.name;

        const description = document.createElement("p");
        description.className = "product-desc";
        description.textContent = product.description;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-to-cart-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        bottom.append(price, button);
        info.append(category, title, description, bottom);
        card.append(image, info);

        productsGrid.append(card);
    });
}

// ADD TO CART
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();

    showToast("Product added to cart!");
}

// SAVE CART
function saveCart() {
    localStorage.setItem("store_cart", JSON.stringify(cart));
}

// CHANGE QUANTITY
function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);

    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart();
    updateCartUI();
}

// REMOVE PRODUCT
function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);

    saveCart();
    updateCartUI();
}

// UPDATE CART
function updateCartUI() {
    const totalCount = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = totalCount;
    cartTotal.textContent = formatPrice(totalPrice);

    cartItemsContainer.replaceChildren();

    if (cart.length === 0) {
        cartItemsContainer.textContent = "Your cart is empty";
        cartFooter.style.display = "none";
        return;
    }

    cartFooter.style.display = "block";

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";

        const info = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            formatPrice(item.price) + " × " + item.quantity;

        info.append(title, price);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const minus = document.createElement("button");
        minus.className = "qty-btn";
        minus.textContent = "-";
        minus.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.className = "qty-btn";
        plus.textContent = "+";
        plus.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "×";
        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        controls.append(minus, quantity, plus, remove);
        row.append(info, controls);

        cartItemsContainer.append(row);
    });
}

// OPEN AND CLOSE CART
function toggleCart(isOpen) {
    cartDrawer.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
}

document.getElementById("openCartBtn")
    .addEventListener("click", () => toggleCart(true));

document.getElementById("closeCartBtn")
    .addEventListener("click", () => toggleCart(false));

overlay.addEventListener("click", () => toggleCart(false));

// SEARCH
searchInput.addEventListener("input", event => {
    searchQuery = event.target.value;
    renderProducts();
});

// CATEGORY FILTERS
categoryFilters.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    currentCategory = button.dataset.category;

    renderProducts();
});

// PLACE ORDER
checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (cart.length === 0) return;

    const customer = {
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        address: document.getElementById("customerAddress").value.trim()
    };

    const items = cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity
    }));

    try {
        const result = await apiRequest("/orders", {
            method: "POST",
            body: JSON.stringify({
                customer: customer,
                items: items
            })
        });

        cart = [];

        saveCart();
        updateCartUI();
        checkoutForm.reset();
        toggleCart(false);

        showToast(
            "Thank you! Order #" + result.order_id + " placed!"
        );

    } catch (error) {
        showToast(error.message);
    }
});

// START APPLICATION
loadProducts();
