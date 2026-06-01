// Product Data - Authentic Cane Furniture
const products = [
    {
        id: 1,
        name: "Handwoven Cane Three-Seater Sofa",
        category: "sofa",
        price: 28500,
        image: "cane sofa.jpg",
        images: [
            "cane sofa.jpg",
            "sofa.webp",
            "cane sofa.jpg"
        ],
        description: "Traditional handwoven cane three-seater sofa with solid teak wood frame. Perfect blend of comfort and elegance.",
        rating: 4.7,
        reviews: 34,
        features: ["100% natural cane", "Solid teak frame", "Handwoven backrest", "Water-resistant finish", "10-year warranty"]
    },
    {
        id: 2,
        name: "Classic Cane Peacock Chair",
        category: "chair",
        price: 12500,
        image: "cane chair 2.jpg",
        images: [
            "cane chair 2.jpg",
            "cane chir.jpg",
            "cane chair 2.jpg"
        ],
        description: "Elegant peacock chair with intricate cane weaving and high back design. A statement piece for any room.",
        rating: 4.8,
        reviews: 52,
        features: ["Intricate peacock design", "High back support", "Premium cane weaving", "Sturdy base", "Easy maintenance"]
    },
    {
        id: 3,
        name: "Traditional Cane Rocking Chair",
        category: "chair",
        price: 9500,
        image: "cane chir.jpg",
        images: [
            "cane chir.jpg",
            "cane chair 2.jpg",
            "cane chir.jpg"
        ],
        description: "Handcrafted cane rocking chair with smooth gliding motion. Perfect for relaxation and meditation.",
        rating: 4.6,
        reviews: 28,
        features: ["Smooth rocking mechanism", "Ergonomic design", "Premium cane seat", "Solid wood frame", "Traditional craftsmanship"]
    },
    {
        id: 4,
        name: "Cane and Teak Dining Table Set",
        category: "table",
        price: 32000,
        image: "Dining set 1.jpg",
        images: [
            "Dining set 1.jpg",
            "table 1.jpg",
            "Dining set 1.jpg"
        ],
        description: "Six-seater dining table with cane woven details and teak wood construction. Includes matching chairs.",
        rating: 4.9,
        reviews: 18,
        features: ["6-seater capacity", "Cane table details", "6 matching chairs", "Teak wood construction", "Easy to clean"]
    },
    {
        id: 5,
        name: "Outdoor Cane Lounge Set",
        category: "outdoor",
        price: 35000,
        image: "out door 1.webp",
        images: [
            "out door 1.webp",
            "out door 2.jpg",
            "out door 1.webp"
        ],
        description: "Weather-resistant outdoor lounge set with synthetic cane and aluminum frame. Perfect for patios and gardens.",
        rating: 4.5,
        reviews: 12,
        features: ["Weather-resistant cane", "Aluminum frame", "UV protection", "Includes cushions", "3-piece set"]
    },
    {
        id: 6,
        name: "Vintage Cane Armchair",
        category: "chair",
        price: 8500,
        image: "cane chair 2.jpg",
        images: [
            "cane chair 2.jpg",
            "cane chir.jpg",
            "cane chair 2.jpg"
        ],
        description: "Vintage-style armchair with detailed cane work and curved armrests. Adds timeless elegance to any space.",
        rating: 4.4,
        reviews: 21,
        features: ["Vintage design", "Curved armrests", "Detailed cane work", "Comfortable seating", "Solid construction"]
    },
    {
        id: 7,
        name: "Cane Two-Seater Love Seat",
        category: "sofa",
        price: 18500,
        image: "cane sofa.jpg",
        images: [
            "cane sofa.jpg",
            "sofa.webp",
            "cane sofa.jpg"
        ],
        description: "Intimate two-seater love seat with cane back and sides. Perfect for cozy corners and balconies.",
        rating: 4.7,
        reviews: 19,
        features: ["Two-seater design", "Cane back and sides", "Comfortable cushions", "Compact size", "Modern appeal"]
    },
    {
        id: 8,
        name: "Cane Center Table",
        category: "table",
        price: 7500,
        image: "table 1.jpg",
        images: [
            "table 1.jpg",
            "Dining set 1.jpg",
            "table 1.jpg"
        ],
        description: "Elegant center table with cane weaving and glass top. Perfect centerpiece for living rooms.",
        rating: 4.6,
        reviews: 16,
        features: ["Cane woven base", "Tempered glass top", "Lower storage shelf", "Sturdy construction", "Easy assembly"]
    },
    {
        id: 9,
        name: "Cane Bar Stools Set of 2",
        category: "chair",
        price: 11000,
        image: "cane chair 2.jpg",
        images: [
            "cane chair 2.jpg",
            "cane chir.jpg",
            "cane chair 2.jpg"
        ],
        description: "Modern bar stools with cane seats and backrests. Perfect for kitchen counters and home bars.",
        rating: 4.5,
        reviews: 14,
        features: ["Set of 2 stools", "Cane seats and back", "Adjustable height", "Swivel design", "Foot rest"]
    },
    {
        id: 10,
        name: "Cane Wardrobe with Drawers",
        category: "storage",
        price: 25000,
        image: "out door 2.jpg",
        images: [
            "out door 2.jpg",
            "out door 1.webp",
            "out door 2.jpg"
        ],
        description: "Spacious wardrobe with cane door panels and built-in drawers. Combines storage with elegant design.",
        rating: 4.8,
        reviews: 9,
        features: ["Cane door panels", "4 built-in drawers", "Hanging space", "Mirror option", "Solid wood construction"]
    },
    {
        id: 11,
        name: "Cane Swing Chair",
        category: "outdoor",
        price: 14500,
        image: "out door 1.webp",
        images: [
            "out door 1.webp",
            "out door 2.jpg",
            "out door 1.webp"
        ],
        description: "Hanging swing chair with cane weaving and comfortable cushions. Perfect for verandas and gardens.",
        rating: 4.7,
        reviews: 23,
        features: ["Hanging design", "Cane weaving", "Comfortable cushions", "Sturdy frame", "Weather-resistant"]
    },
    {
        id: 12,
        name: "Cane Bookshelf",
        category: "storage",
        price: 12000,
        image: "out door 2.jpg",
        images: [
            "out door 2.jpg",
            "out door 1.webp",
            "out door 2.jpg"
        ],
        description: "Five-tier bookshelf with cane back panels and solid wood shelves. Elegant storage solution.",
        rating: 4.6,
        reviews: 11,
        features: ["5-tier design", "Cane back panels", "Solid wood shelves", "Spacious storage", "Easy assembly"]
    }
];

// Shopping Cart
let cart = [];
let currentUser = null;
let currentProduct = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadPopularProducts();
    loadAllProducts();
    updateCartCount();
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Load user from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
});

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('show'));
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('show');
    }
    
    // Update navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    const activeBtn = document.querySelector(`.nav-btn[onclick="showPage('${pageId}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Close mobile menu
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
    
    // Load page-specific content
    if (pageId === 'cart') {
        loadCartItems();
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

// Product Loading Functions
function loadPopularProducts() {
    const container = document.getElementById('popularProducts');
    if (!container) return;
    
    const popularProducts = products.slice(0, 2);
    container.innerHTML = popularProducts.map(product => createProductCard(product)).join('');
}

function loadAllProducts() {
    const container = document.getElementById('allProducts');
    if (!container) return;
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="card">
            <img src="${product.image}" alt="${product.name}" onclick="showProductDetails(${product.id})">
            <div class="card-content">
                <h3>${product.name}</h3>
                <div class="rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
                <button class="btn primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Product Details Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    // Populate modal
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalPrice').textContent = `₹${product.price.toLocaleString('en-IN')}`;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalRating').innerHTML = generateStars(product.rating) + ` (${product.reviews} reviews)`;
    
    // Load main image
    document.getElementById('modalMainImage').src = product.image;
    
    // Load thumbnails
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    thumbnailContainer.innerHTML = product.images.map((img, index) => `
        <img src="${img}" alt="Thumbnail ${index + 1}" 
             onclick="changeMainImage('${img}')" 
             class="${index === 0 ? 'active' : ''}">
    `).join('');
    
    // Load features
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');
    
    // Reset quantity
    document.getElementById('quantity').value = 1;
    
    // Show modal
    document.getElementById('productModal').style.display = 'block';
}

function changeMainImage(imageSrc) {
    document.getElementById('modalMainImage').src = imageSrc;
    
    // Update thumbnail active state
    const thumbnails = document.querySelectorAll('.thumbnail-container img');
    thumbnails.forEach(thumb => {
        if (thumb.src === imageSrc) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    currentProduct = null;
}

// Quantity Functions
function increaseQuantity() {
    const input = document.getElementById('quantity');
    const currentValue = parseInt(input.value);
    if (currentValue < 10) {
        input.value = currentValue + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('quantity');
    const currentValue = parseInt(input.value);
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}

// Shopping Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
    
    // Close product modal if open
    closeProductModal();
}

function addToCartFromModal() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('quantity').value);
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...currentProduct,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${currentProduct.name} added to cart!`);
    closeProductModal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCartItems();
    showNotification('Item removed from cart');
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            loadCartItems();
        }
    }
}

function loadCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <button class="btn primary" onclick="showPage('products')">
                    <i class="fas fa-shopping-bag"></i>
                    Browse Products
                </button>
            </div>
        `;
        updateCartSummary();
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-selector">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" max="10" 
                           onchange="updateCartQuantity(${item.id}, parseInt(this.value))">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 500;
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('tax').textContent = `₹${tax.toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartCountTop').textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartCount();
        loadCartItems();
        showNotification('Cart cleared');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to continue', 'error');
        openLoginModal();
        return;
    }
    
    // Process checkout (in real app, this would integrate with payment gateway)
    showNotification('Processing checkout...');
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartCount();
        loadCartItems();
        showNotification('Order placed successfully! Thank you for your purchase.');
        showPage('home');
    }, 2000);
}

function buyNow() {
    if (!currentProduct) return;
    
    // Add to cart and go to checkout
    cart = [{
        ...currentProduct,
        quantity: parseInt(document.getElementById('quantity').value)
    }];
    
    saveCart();
    updateCartCount();
    closeProductModal();
    showPage('cart');
    checkout();
}

// Search and Filter Functions
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    const container = document.getElementById('allProducts');
    if (container) {
        container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    }
}

function filterProducts() {
    const category = document.getElementById('categoryFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    
    let filteredProducts = products;
    
    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === category);
    }
    
    // Filter by price
    if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(p => p.replace('+', ''));
        filteredProducts = filteredProducts.filter(product => {
            if (max) {
                return product.price >= parseInt(min) && product.price <= parseInt(max);
            } else {
                return product.price >= parseInt(min);
            }
        });
    }
    
    const container = document.getElementById('allProducts');
    if (container) {
        container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    }
}

function sortProducts() {
    const sortBy = document.getElementById('sortBy').value;
    let sortedProducts = [...products];
    
    switch(sortBy) {
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
    }
    
    const container = document.getElementById('allProducts');
    if (container) {
        container.innerHTML = sortedProducts.map(product => createProductCard(product)).join('');
    }
}

function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    showPage('products');
    filterProducts();
}

// Contact Form
function submitContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    // In real app, this would send to server
    showNotification('Message sent successfully! We\'ll get back to you soon.');
    
    // Clear form
    event.target.reset();
}

// Authentication Functions
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function openSignupModal() {
    closeLoginModal();
    document.getElementById('signupModal').style.display = 'block';
}

function closeSignupModal() {
    document.getElementById('signupModal').style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!email.includes('@')) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate authentication (in real app, this would verify with server)
    currentUser = {
        id: 1,
        name: email.split('@')[0],
        email: email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserInterface();
    closeLoginModal();
    showNotification(`Welcome back, ${currentUser.name}!`);
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Basic validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!email.includes('@')) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Simulate registration (in real app, this would create account on server)
    currentUser = {
        id: Date.now(),
        name: name,
        email: email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserInterface();
    closeSignupModal();
    showNotification(`Welcome to Raj Cane Furniture, ${name}!`);
}

function updateUserInterface() {
    const userBtnText = document.getElementById('userBtnText');
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');
    const logoutLink = document.getElementById('logoutLink');
    const userProfile = document.getElementById('userProfile');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const adminNavBtn = document.getElementById('adminNavBtn');
    
    if (currentUser) {
        // User is logged in
        userBtnText.textContent = currentUser.name;
        loginLink.style.display = 'none';
        signupLink.style.display = 'none';
        logoutLink.style.display = 'block';
        
        // Show sidebar profile
        userProfile.style.display = 'block';
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;
        
        // Check if user is admin (simple check - in real app would be server-side)
        if (currentUser.email === 'admin@rajcanefurniture.com' || currentUser.name === 'admin') {
            adminNavBtn.style.display = 'flex';
        } else {
            adminNavBtn.style.display = 'none';
        }
    } else {
        // User is logged out
        userBtnText.textContent = 'Login';
        loginLink.style.display = 'block';
        signupLink.style.display = 'block';
        logoutLink.style.display = 'none';
        
        // Hide sidebar profile and admin nav
        userProfile.style.display = 'none';
        adminNavBtn.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    closeUserDropdown();
    showNotification('Logged out successfully!');
    
    // Redirect to home if on cart or checkout
    const currentPage = document.querySelector('.page.show');
    if (currentPage && (currentPage.id === 'cart')) {
        showPage('home');
    }
}

function openForgotPassword() {
    showNotification('Password reset link sent to your email!');
}

// User Dropdown Functions
function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
    
    // Close dropdown when clicking outside
    if (dropdown.classList.contains('show')) {
        setTimeout(() => {
            document.addEventListener('click', closeUserDropdownOutside);
        }, 100);
    }
}

function closeUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.remove('show');
    document.removeEventListener('click', closeUserDropdownOutside);
}

function closeUserDropdownOutside(event) {
    const dropdown = document.getElementById('userDropdown');
    const userBtn = document.querySelector('.user-btn');
    
    if (!dropdown.contains(event.target) && !userBtn.contains(event.target)) {
        closeUserDropdown();
    }
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageElement = document.getElementById('notificationMessage');
    
    messageElement.textContent = message;
    
    // Set background color based on type
    if (type === 'error') {
        notification.style.background = '#dc3545';
    } else if (type === 'warning') {
        notification.style.background = '#ffc107';
        notification.style.color = '#333';
    } else {
        notification.style.background = '#28a745';
        notification.style.color = 'white';
    }
    
    notification.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Escape key closes modals
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }
    
    // Ctrl+K focuses search
    if (event.ctrlKey && event.key === 'k') {
        event.preventDefault();
        document.getElementById('searchInput')?.focus();
    }
});

// Smooth scroll for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Admin Dashboard Functions
let editingProductId = null;
let adminOrders = [];
let adminStats = {
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0
};

function loadAdminDashboard() {
    if (!isAdmin()) {
        showNotification('Access denied. Admin privileges required.', 'error');
        showPage('home');
        return;
    }
    
    updateAdminStats();
    loadAdminProducts();
    loadAdminOrders();
}

function isAdmin() {
    return currentUser && (currentUser.email === 'admin@rajcanefurniture.com' || currentUser.name === 'admin');
}

function updateAdminStats() {
    // Calculate stats
    adminStats.totalProducts = products.length;
    adminStats.totalOrders = adminOrders.length;
    adminStats.totalUsers = 1; // Simulated count
    adminStats.totalRevenue = adminOrders.reduce((total, order) => total + order.total, 0);
    
    // Update UI
    document.getElementById('totalProducts').textContent = adminStats.totalProducts;
    document.getElementById('totalOrders').textContent = adminStats.totalOrders;
    document.getElementById('totalUsers').textContent = adminStats.totalUsers;
    document.getElementById('totalRevenue').textContent = `₹${adminStats.totalRevenue.toLocaleString('en-IN')}`;
}

function loadAdminProducts() {
    const tbody = document.getElementById('adminProductsTable');
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td><img src="${product.image}" alt="${product.name}"></td>
            <td>${product.name}</td>
            <td><span class="status-badge status-${product.category}">${product.category}</span></td>
            <td>₹${product.price.toLocaleString('en-IN')}</td>
            <td>${product.rating} ⭐</td>
            <td>${product.stock || 50}</td>
            <td>
                <div class="admin-actions-buttons">
                    <button class="view-btn" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="edit-btn" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-btn" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminOrders() {
    const tbody = document.getElementById('adminOrdersTable');
    if (!tbody) return;
    
    // Generate sample orders if none exist
    if (adminOrders.length === 0) {
        adminOrders = [
            {
                id: 'ORD001',
                customer: 'Rahul Sharma',
                products: 'Handwoven Cane Three-Seater Sofa',
                total: 28500,
                status: 'completed',
                date: '2024-01-15'
            },
            {
                id: 'ORD002',
                customer: 'Priya Patel',
                products: 'Classic Cane Peacock Chair',
                total: 12500,
                status: 'processing',
                date: '2024-01-16'
            },
            {
                id: 'ORD003',
                customer: 'Amit Kumar',
                products: 'Traditional Cane Rocking Chair',
                total: 9500,
                status: 'pending',
                date: '2024-01-17'
            }
        ];
    }
    
    tbody.innerHTML = adminOrders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.products}</td>
            <td>₹${order.total.toLocaleString('en-IN')}</td>
            <td><span class="status-badge status-${order.status}">${order.status}</span></td>
            <td>${order.date}</td>
            <td>
                <div class="admin-actions-buttons">
                    <button class="view-btn" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="edit-btn" onclick="updateOrderStatus('${order.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function searchAdminProducts() {
    const searchTerm = document.getElementById('adminSearch').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    const tbody = document.getElementById('adminProductsTable');
    if (tbody) {
        tbody.innerHTML = filteredProducts.map(product => `
            <tr>
                <td>${product.id}</td>
                <td><img src="${product.image}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td><span class="status-badge status-${product.category}">${product.category}</span></td>
                <td>₹${product.price.toLocaleString('en-IN')}</td>
                <td>${product.rating} ⭐</td>
                <td>${product.stock || 50}</td>
                <td>
                    <div class="admin-actions-buttons">
                        <button class="view-btn" onclick="viewProduct(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="edit-btn" onclick="editProduct(${product.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-btn" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

function filterAdminProducts() {
    const category = document.getElementById('adminCategoryFilter').value;
    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    
    const tbody = document.getElementById('adminProductsTable');
    if (tbody) {
        tbody.innerHTML = filteredProducts.map(product => `
            <tr>
                <td>${product.id}</td>
                <td><img src="${product.image}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td><span class="status-badge status-${product.category}">${product.category}</span></td>
                <td>₹${product.price.toLocaleString('en-IN')}</td>
                <td>${product.rating} ⭐</td>
                <td>${product.stock || 50}</td>
                <td>
                    <div class="admin-actions-buttons">
                        <button class="view-btn" onclick="viewProduct(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="edit-btn" onclick="editProduct(${product.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-btn" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

// Product Management Functions
function openAddProductModal() {
    editingProductId = null;
    document.getElementById('productFormTitle').textContent = 'Add New Product';
    document.getElementById('productForm').reset();
    document.getElementById('productFormModal').style.display = 'block';
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    editingProductId = productId;
    document.getElementById('productFormTitle').textContent = 'Edit Product';
    
    // Populate form
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock || 50;
    document.getElementById('productRating').value = product.rating;
    document.getElementById('productImage').value = product.image;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productFeatures').value = product.features.join(', ');
    document.getElementById('productImages').value = product.images.join(', ');
    
    document.getElementById('productFormModal').style.display = 'block';
}

function closeProductFormModal() {
    document.getElementById('productFormModal').style.display = 'none';
    editingProductId = null;
}

function handleProductSubmit(event) {
    event.preventDefault();
    
    const productData = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        rating: parseFloat(document.getElementById('productRating').value) || 4.5,
        image: document.getElementById('productImage').value,
        description: document.getElementById('productDescription').value,
        features: document.getElementById('productFeatures').value.split(',').map(f => f.trim()).filter(f => f),
        images: document.getElementById('productImages').value.split(',').map(i => i.trim()).filter(i => i),
        reviews: editingProductId ? products.find(p => p.id === editingProductId).reviews : 0
    };
    
    if (editingProductId) {
        // Update existing product
        const index = products.findIndex(p => p.id === editingProductId);
        products[index] = { ...products[index], ...productData };
        showNotification('Product updated successfully!');
    } else {
        // Add new product
        const newProduct = {
            id: Math.max(...products.map(p => p.id)) + 1,
            ...productData
        };
        products.push(newProduct);
        showNotification('Product added successfully!');
    }
    
    closeProductFormModal();
    loadAdminProducts();
    loadAllProducts();
    loadPopularProducts();
    updateAdminStats();
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        loadAdminProducts();
        loadAllProducts();
        loadPopularProducts();
        updateAdminStats();
        showNotification('Product deleted successfully!');
    }
}

function viewProduct(productId) {
    showProductDetails(productId);
}

function viewOrder(orderId) {
    const order = adminOrders.find(o => o.id === orderId);
    if (order) {
        showNotification(`Order ${orderId}: ${order.customer} - ${order.status}`);
    }
}

function updateOrderStatus(orderId) {
    const order = adminOrders.find(o => o.id === orderId);
    if (order) {
        const statuses = ['pending', 'processing', 'completed', 'cancelled'];
        const currentIndex = statuses.indexOf(order.status);
        const newStatus = statuses[(currentIndex + 1) % statuses.length];
        order.status = newStatus;
        loadAdminOrders();
        showNotification(`Order ${orderId} status updated to ${newStatus}`);
    }
}

function exportProducts() {
    const dataStr = JSON.stringify(products, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'cane_products_' + new Date().toISOString().slice(0,10) + '.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Products exported successfully!');
}

// Update showPage function to handle admin dashboard
const originalShowPage = showPage;
showPage = function(pageId) {
    if (pageId === 'admin' && !isAdmin()) {
        showNotification('Access denied. Admin privileges required.', 'error');
        return;
    }
    
    originalShowPage(pageId);
    
    if (pageId === 'admin') {
        loadAdminDashboard();
    }
};

// Lazy loading for images (performance optimization)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();
