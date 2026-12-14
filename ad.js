// Product catalog data
const products = [
    {
        id: 1,
        name: "Wireless Noise-Canceling Headphones",
        category: "Audio",
        price: 199.99,
        description: "Active noise cancellation with 30-hour battery life and plush memory-foam ear cushions.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    },
    {
        id: 2,
        name: "Smart Fitness Watch Pro",
        category: "Gadgets",
        price: 149.50,
        description: "Heart rate tracking, built-in GPS, sleep monitoring, and water resistance up to 50m.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
    },
    {
        id: 3,
        name: "Mechanical RGB Keyboard",
        category: "Peripherals",
        price: 89.99,
        description: "Tactile brown mechanical switches with customizable per-key RGB backlighting.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&q=80"
    },
    {
        id: 4,
        name: "USB-C 7-in-1 Multiport Hub",
        category: "Accessories",
        price: 39.99,
        description: "Expand your laptop with 4K HDMI, 100W Power Delivery, USB 3.0, and SD card slots.",
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&q=80"
    },
    {
        id: 5,
        name: "Bluetooth Portable Speaker",
        category: "Audio",
        price: 79.00,
        description: "360-degree immersive sound with punchy bass and IP67 dust/waterproof rating.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80"
    },
    {
        id: 6,
        name: "Ergonomic Wireless Mouse",
        category: "Peripherals",
        price: 59.99,
        description: "Sculpted design to reduce wrist strain with adjustable DPI and silent clicks.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80"
    },
    {
        id: 7,
        name: "Mini Drone with 4K Camera",
        category: "Gadgets",
        price: 299.00,
        description: "Ultra-light foldable drone with 3-axis gimbal stabilization and 30-min flight time.",
        image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&q=80"
    },
    {
        id: 8,
        name: "Braided 100W Fast-Charging Cable",
        category: "Accessories",
        price: 19.99,
        description: "Durable 2-meter nylon-braided USB-C to USB-C cable built for rapid charging.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80"
    }
];

// Application state
let cart = JSON.parse(localStorage.getItem('store_cart')) || [];
let currentCategory = 'All';
let searchQuery = '';

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const cartFooter = document.getElementById('cartFooter');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const checkoutForm = document.getElementById('checkoutForm');
const toast = document.getElementById('toast');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Format currency
function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Render product catalog
function renderProducts() {
    const filtered = products.filter(product => {
        const matchesCategory = currentCategory === 'All' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px 0;">No products found matching your search.</p>';
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add item to cart
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`Added "${product.name}" to cart`);
};

// Change item quantity in cart
window.changeQuantity = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart();
    updateCartUI();
};

// Remove item from cart
window.removeFromCart = function(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
};

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('store_cart', JSON.stringify(cart));
}

// Update cart UI
function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalCount;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); margin-top: 40px;">Your cart is empty</p>';
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)} × ${item.quantity}</div>
            </div>
            <div class="cart-controls">
                <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">×</button>
            </div>
        </div>
    `).join('');
}

// Toggle cart drawer
function toggleCart(isOpen) {
    cartDrawer.classList.toggle('active', isOpen);
    overlay.classList.toggle('active', isOpen);
}

document.getElementById('openCartBtn').addEventListener('click', () => toggleCart(true));
document.getElementById('closeCartBtn').addEventListener('click', () => toggleCart(false));
overlay.addEventListener('click', () => toggleCart(false));

// Search and category filtering
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

categoryFilters.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    currentCategory = e.target.dataset.category;
    renderProducts();
});

// Submit order
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const customerName = document.getElementById('customerName').value.trim();
    const orderId = Math.floor(100000 + Math.random() * 900000);

    cart = [];
    saveCart();
    updateCartUI();
    checkoutForm.reset();
    toggleCart(false);
    showToast(`Thank you, ${customerName}! Order #${orderId} placed successfully.`);
});
