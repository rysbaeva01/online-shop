
const products = [
    {
        id: 1,
        name: "Wireless Noise-Canceling Headphones",
        category: "Audio",
        price: 199.99,
        description: "Active noise cancellation with 30-hour battery life and memory-foam ear cushions.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    },
    {
        id: 2,
        name: "Smart Fitness Watch Pro",
        category: "Gadgets",
        price: 149.50,
        description: "Heart rate tracking, built-in GPS, sleep monitoring and water resistance up to 50m.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
    },
    {
        id: 3,
        name: "Mechanical RGB Keyboard",
        category: "Peripherals",
        price: 89.99,
        description: "Tactile mechanical switches with customizable RGB backlighting.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80"
    },
    {
        id: 4,
        name: "USB-C 7-in-1 Multiport Hub",
        category: "Accessories",
        price: 39.99,
        description: "Expand your laptop with HDMI, USB ports and SD card slots.",
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&q=80"
    },
    {
        id: 5,
        name: "Bluetooth Portable Speaker",
        category: "Audio",
        price: 79.00,
        description: "Portable speaker with immersive sound and waterproof design.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80"
    },
    {
        id: 6,
        name: "Ergonomic Wireless Mouse",
        category: "Peripherals",
        price: 59.99,
        description: "Comfortable wireless mouse with adjustable DPI and silent clicks.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80"
    },
    {
        id: 7,
        name: "Mini Drone with 4K Camera",
        category: "Gadgets",
        price: 299.00,
        description: "Foldable drone with camera stabilization and 30-minute flight time.",
        image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80"
    },
    {
        id: 8,
        name: "Braided 100W Fast-Charging Cable",
        category: "Accessories",
        price: 19.99,
        description: "Durable 2-meter USB-C charging cable.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80"
    }
];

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

function saveCart() {
    localStorage.setItem("store_cart", JSON.stringify(cart));
}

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
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast("Product added to cart!");
}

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

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
}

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

function toggleCart(isOpen) {
    cartDrawer.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
}

document.getElementById("openCartBtn")
    .addEventListener("click", () => toggleCart(true));

document.getElementById("closeCartBtn")
    .addEventListener("click", () => toggleCart(false));

overlay.addEventListener("click", () => toggleCart(false));

searchInput.addEventListener("input", event => {
    searchQuery = event.target.value;
    renderProducts();
});

categoryFilters.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    document.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    currentCategory = button.dataset.category;

    renderProducts();
});

checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    const customer = {
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        address: document.getElementById("customerAddress").value.trim()
    };

    const order = {
        id: Date.now(),
        customer: customer,
        items: cart,
        total: cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        ),
        date: new Date().toLocaleString()
    };

    const orders = JSON.parse(
        localStorage.getItem("store_orders") || "[]"
    );

    orders.push(order);
    localStorage.setItem("store_orders", JSON.stringify(orders));

    cart = [];
    saveCart();
    updateCartUI();
    checkoutForm.reset();
    toggleCart(false);

    showToast("Thank you! Your order was saved in this browser.");
});

renderProducts();
updateCartUI();
