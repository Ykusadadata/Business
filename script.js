// Sample products data
const products = [
    {
        id: 1,
        name: "Customer Analytics",
        price: 199,
        description: "Comprehensive customer behavior and demographics dataset",
        records: "50,000 records"
    },
    {
        id: 2,
        name: "Market Trends",
        price: 299,
        description: "Real-time market data and trend analysis",
        records: "100,000 records"
    },
    {
        id: 3,
        name: "Sales Data",
        price: 149,
        description: "Historical sales data and patterns",
        records: "25,000 records"
    },
    {
        id: 4,
        name: "Geographic Data",
        price: 249,
        description: "Location-based demographic and economic data",
        records: "75,000 records"
    },
    {
        id: 5,
        name: "Business Intelligence",
        price: 399,
        description: "Comprehensive BI dataset with multiple dimensions",
        records: "200,000 records"
    },
    {
        id: 6,
        name: "Social Media Analytics",
        price: 179,
        description: "Social engagement metrics and user behavior",
        records: "40,000 records"
    }
];

// Shopping cart
let cart = [];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const cartLink = document.querySelector('.cart-link');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.querySelector('.close');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');
const cartCount = document.getElementById('cart-count');
const contactForm = document.getElementById('contact-form');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Initialize products
function initProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-header">
                <h3>${product.name}</h3>
            </div>
            <div class="product-body">
                <p class="product-description">${product.description}</p>
                <p class="product-details">📊 ${product.records}</p>
                <p class="product-price">$${product.price}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
    alert(`${product.name} added to cart!`);
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update cart display
function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        totalPrice.textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-price">$${item.price}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    totalPrice.textContent = total;
}

// Cart modal events
cartLink.addEventListener('click', () => {
    cartModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your order! Proceeding to payment...');
    cart = [];
    updateCart();
    cartModal.style.display = 'none';
});

// Contact form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Close mobile menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.style.display = 'none';
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initProducts();
    updateCart();
});