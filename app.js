// ============================================
// FITNEST - PRODUCT DATA AND WEBSITE FUNCTIONS
// ============================================

// Edit product names, prices and descriptions here.
const products = [
    { id: 1, name: "Product One", price: 60, image: "Product 01.jpg", description: "A quality FitNest product selected to support your healthy lifestyle. Simple, useful and made for everyday use." },
    { id: 2, name: "Product Two", price: 60, image: "Product 02.jpg", description: "A useful everyday product from FitNest. Add it to your collection and enjoy a healthier lifestyle." },
    { id: 3, name: "Product Three", price: 75, image: "Product 03.jpg", description: "A quality product chosen for people who care about health, fitness and an active lifestyle." },
    { id: 4, name: "Product Four", price: 85, image: "Product 04.jpg", description: "A practical FitNest choice for your daily healthy routine. See the product image and add it to your cart." },
    { id: 5, name: "Product Five", price: 90, image: "Product 05.jpg", description: "Bring a little more wellness into your everyday routine with this FitNest product." },
    { id: 6, name: "Product Six", price: 100, image: "Product 06.jpg", description: "A selected FitNest item for your health and fitness needs. Order it easily through the shopping cart." },
    { id: 7, name: "Product Seven", price: 120, image: "Product 07.jpg", description: "A quality addition to your healthy lifestyle. Check the details and add this item to your cart." },
    { id: 8, name: "Product Eight", price: 80, image: "Product 08.jpg", description: "A simple and useful product from FitNest, selected with your everyday needs in mind." }
];

const CART_KEY = "fitnestCart";
const USERS_KEY = "fitnestUsers";
const CURRENT_USER_KEY = "fitnestCurrentUser";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function formatPrice(amount) {
    return "৳" + Number(amount).toFixed(0);
}

function productCard(product) {
    return `
        <div class="product-card">
            <a class="product-image-link" href="product-details.html?id=${product.id}">
                <img src="./${product.image}" alt="${product.name}">
            </a>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <div class="product-actions">
                <a class="details-button" href="product-details.html?id=${product.id}">View Details</a>
                <button type="button" class="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
}

function renderProducts() {
    const featured = document.getElementById("featured-products");
    const all = document.getElementById("all-products");

    if (featured) featured.innerHTML = products.slice(0, 2).map(productCard).join("");
    if (all) all.innerHTML = products.map(productCard).join("");
}

function addToCart(productId) {
    const product = products.find(item => item.id === Number(productId));
    if (!product) return;

    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: product.id, quantity: 1 });
    }

    saveCart(cart);
    alert(`${product.name} added to your cart!`);
}

function updateCartCount() {
    const totalQuantity = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = totalQuantity;
    });
}

function renderProductDetails() {
    const container = document.getElementById("product-details");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));
    const product = products.find(item => item.id === productId);

    if (!product) {
        container.innerHTML = `<h2>Product not found</h2><p>Please select a product from our products page.</p><a class="main-link" href="products.html">Back to Products</a>`;
        return;
    }

    document.title = `FitNest - ${product.name}`;
    container.innerHTML = `
        <div class="details-image">
            <img src="./${product.image}" alt="${product.name}">
        </div>
        <div class="details-info">
            <h2>${product.name}</h2>
            <p class="details-price">${formatPrice(product.price)}</p>
            <p>${product.description}</p>
            <button type="button" class="add-to-cart details-add" data-product-id="${product.id}">Add to Cart</button>
            <a class="back-link" href="products.html">← Back to Products</a>
        </div>
    `;
}

function renderCart() {
    const itemsContainer = document.getElementById("cart-items");
    const summaryContainer = document.getElementById("cart-summary");
    if (!itemsContainer || !summaryContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        itemsContainer.innerHTML = `<p class="empty-cart">Your cart is currently empty.</p>`;
        summaryContainer.innerHTML = "";
        return;
    }

    let total = 0;
    itemsContainer.innerHTML = cart.map(cartItem => {
        const product = products.find(item => item.id === cartItem.id);
        if (!product) return "";

        const lineTotal = product.price * cartItem.quantity;
        total += lineTotal;

        return `
            <div class="cart-item">
                <img src="./${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <h3>${product.name}</h3>
                    <p>${formatPrice(product.price)} each</p>
                    <p class="line-total">Subtotal: ${formatPrice(lineTotal)}</p>
                </div>
                <div class="quantity-controls">
                    <button type="button" class="quantity-btn" data-action="decrease" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
                    <span>${cartItem.quantity}</span>
                    <button type="button" class="quantity-btn" data-action="increase" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-button" data-action="remove" data-product-id="${product.id}">Remove</button>
            </div>
        `;
    }).join("");

    summaryContainer.innerHTML = `
        <div class="cart-total">Total: ${formatPrice(total)}</div>
        <button type="button" class="checkout-button" id="checkout-button">Proceed to Checkout</button>
        <p class="checkout-note">Demo checkout only — no real payment will be processed.</p>
    `;
}

function changeCartItem(productId, action) {
    let cart = getCart();
    const item = cart.find(entry => entry.id === Number(productId));
    if (!item) return;

    if (action === "increase") item.quantity += 1;
    if (action === "decrease") item.quantity -= 1;
    if (action === "remove" || item.quantity <= 0) {
        cart = cart.filter(entry => entry.id !== Number(productId));
    }

    saveCart(cart);
    renderCart();
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    } catch {
        return null;
    }
}

function updateAuthNavigation() {
    const user = getCurrentUser();
    document.querySelectorAll(".auth-link").forEach(link => {
        if (user) {
            link.textContent = `Hi, ${user.name.split(" ")[0]}`;
            link.href = "login.html";
        } else {
            link.textContent = "Login";
            link.href = "login.html";
        }
    });
}

function setupAuthentication() {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const heading = document.getElementById("auth-heading");
    const switchText = document.getElementById("auth-switch");
    const message = document.getElementById("auth-message");
    const logoutButton = document.getElementById("logout-button");

    if (!loginForm || !registerForm) return;

    const currentUser = getCurrentUser();
    if (currentUser) {
        heading.textContent = `Welcome, ${currentUser.name}!`;
        loginForm.classList.add("hidden");
        registerForm.classList.add("hidden");
        switchText.classList.add("hidden");
        message.textContent = `You are logged in as ${currentUser.email}.`;
        logoutButton.classList.remove("hidden");
    }

    document.getElementById("show-register").addEventListener("click", () => {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        heading.textContent = "Create Your FitNest Account";
        switchText.innerHTML = `Already have an account? <button type="button" class="text-button" id="show-login">Login</button>`;
        document.getElementById("show-login").addEventListener("click", showLogin);
        message.textContent = "";
    });

    function showLogin() {
        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
        heading.textContent = "Login to FitNest";
        switchText.innerHTML = `Don't have an account? <button type="button" class="text-button" id="show-register">Register</button>`;
        document.getElementById("show-register").addEventListener("click", () => {
            loginForm.classList.add("hidden");
            registerForm.classList.remove("hidden");
            heading.textContent = "Create Your FitNest Account";
            switchText.innerHTML = `Already have an account? <button type="button" class="text-button" id="show-login">Login</button>`;
            document.getElementById("show-login").addEventListener("click", showLogin);
            message.textContent = "";
        });
        message.textContent = "";
    }

    registerForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("register-name").value.trim();
        const email = document.getElementById("register-email").value.trim().toLowerCase();
        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.className = "form-message error";
            return;
        }

        const users = getUsers();
        if (users.some(user => user.email === email)) {
            message.textContent = "An account with this email already exists. Please login.";
            message.className = "form-message error";
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name, email }));
        updateAuthNavigation();

        heading.textContent = `Welcome, ${name}!`;
        registerForm.classList.add("hidden");
        switchText.classList.add("hidden");
        message.textContent = "Registration successful. You are now logged in.";
        message.className = "form-message success";
        logoutButton.classList.remove("hidden");
    });

    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;
        const user = getUsers().find(item => item.email === email && item.password === password);

        if (!user) {
            message.textContent = "Incorrect email or password. If you are new, please register first.";
            message.className = "form-message error";
            return;
        }

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ name: user.name, email: user.email }));
        updateAuthNavigation();
        heading.textContent = `Welcome, ${user.name}!`;
        loginForm.classList.add("hidden");
        registerForm.classList.add("hidden");
        switchText.classList.add("hidden");
        message.textContent = `You are logged in as ${user.email}.`;
        message.className = "form-message success";
        logoutButton.classList.remove("hidden");
    });

    logoutButton.addEventListener("click", () => {
        localStorage.removeItem(CURRENT_USER_KEY);
        updateAuthNavigation();
        heading.textContent = "Login to FitNest";
        loginForm.reset();
        registerForm.reset();
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        switchText.classList.remove("hidden");
        switchText.innerHTML = `Don't have an account? <button type="button" class="text-button" id="show-register">Register</button>`;
        document.getElementById("show-register").addEventListener("click", () => {
            loginForm.classList.add("hidden");
            registerForm.classList.remove("hidden");
            heading.textContent = "Create Your FitNest Account";
            switchText.innerHTML = `Already have an account? <button type="button" class="text-button" id="show-login">Login</button>`;
            document.getElementById("show-login").addEventListener("click", showLogin);
        });
        message.textContent = "You have been logged out.";
        message.className = "form-message";
        logoutButton.classList.add("hidden");
    });
}

document.addEventListener("click", event => {
    const addButton = event.target.closest(".add-to-cart");
    if (addButton) {
        addToCart(addButton.dataset.productId);
        return;
    }

    const cartButton = event.target.closest("[data-action]");
    if (cartButton) {
        changeCartItem(cartButton.dataset.productId, cartButton.dataset.action);
        return;
    }

    if (event.target.id === "checkout-button") {
        const user = getCurrentUser();
        if (!user) {
            alert("Please login or register before checkout.");
            window.location.href = "login.html";
        } else {
            alert("Thank you! This is a demo checkout. Real order processing will be added with a backend.");
        }
    }
});

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderProductDetails();
    renderCart();
    updateCartCount();
    updateAuthNavigation();
    setupAuthentication();

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            document.getElementById("contact-feedback").textContent =
                "Thank you for contacting FitNest! This demo form does not send messages to a server yet.";
            contactForm.reset();
        });
    }
});
