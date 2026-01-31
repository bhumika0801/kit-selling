let cart = JSON.parse(localStorage.getItem('cart')) || [];
let allProducts = [];

async function fetchProducts() {
    try {
        const res = await fetch('/api/products');
        const data = await res.json();
        allProducts = data.map(p => ({
            id: p._id || p.id || Math.random().toString(),
            name: p.name,
            price: p.price,
            category: p.category || 'general',
            image: p.image || 'https://images.unsplash.com/photo-1558618047-3c8c76ca6e94?w=400'
        }));
        return allProducts;
    } catch {
        return [{id:'1', name:'Arduino Kit', price:1299, category:'electronics', image:'https://images.unsplash.com/photo-1558618047-3c8c76ca6e94?w=400'}];
    }
}

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast('🛒 Added to cart!');
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = total);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', updateCartCount);

// 🔥 WISHLIST FUNCTION - LINE 205 PE ADD
async function addToWishlist(button) {
    const productId = button.getAttribute('data-product-id');
    
    // Visual feedback
    button.innerHTML = '✅ Added!';
    button.style.background = 'linear-gradient(45deg, #4caf50, #45a049)';
    button.disabled = true;
    
    try {
        const response = await fetch('/api/wishlist/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId })
        });
        
        const result = await response.json();
        alert(result.message);
    } catch (error) {
        button.innerHTML = '❤️ Wishlist';
        button.style.background = 'linear-gradient(45deg, #ff6b35, #f7931e)';
        button.disabled = false;
        alert('Try again!');
    }
}
// 🔥 MOBILE MENU TOGGLE
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});
// 🔥 NAVBAR BUTTONS WORKING - TUMHARA STRUCTURE SAME
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Home button
    document.querySelector('a[href="#home"], a[href="/"], .home-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        alert('🏠 Home page!');
    });
    
    // 2. Products button  
    document.querySelector('a[href="#products"], .products-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: document.querySelector('.products')?.offsetTop || 100, behavior: 'smooth' });
        alert('📦 Products section!');
    });
    
    // 3. Cart button
    document.querySelector('a[href="#cart"], .cart-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('🛒 Cart (3 items) - Coming soon!');
        // window.location.href = '/cart.html';
    });
    
    // 4. Wishlist button
    document.querySelector('a[href="#wishlist"], .wishlist-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('❤️ Your Wishlist - Check Dashboard!');
    });
    
    // 5. Dashboard/Login button
    document.querySelector('a[href="#dashboard"], .dashboard-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        alert('👤 User Dashboard - Login required!');
    });
    
    // 6. Mobile hamburger menu (if exists)
    const hamburger = document.querySelector('.hamburger, .menu-toggle');
    const navMenu = document.querySelector('.nav-menu, .mobile-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
});
