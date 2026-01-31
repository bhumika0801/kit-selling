// Load Cart Page
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
});

function loadCart() {
    const cartItemsEl = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-button');
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some amazing DIY kits to get started!</p>
                <a href="/products.html" class="cta-button">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    // Display cart items
    cartItemsEl.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <div class="cart-item-price">₹${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button onclick="updateQuantity(${index}, -1)">-</button>
                <input type="number" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)" min="1">
                <button onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <div class="cart-item-total">₹${item.price * item.quantity}</div>
            <button class="remove-item" onclick="removeFromCart(${index})">×</button>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;
    
    subtotalEl.textContent = `₹${subtotal}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    totalEl.textContent = `₹${total}`;
    document.getElementById('total-checkout').textContent = total;
    
    checkoutBtn.style.display = 'block';
    document.getElementById('cart-items-count').textContent = `${cart.length} items`;
}

function updateQuantity(index, change) {
    if (typeof change === 'number') {
        cart[index].quantity += change;
    } else {
        cart[index].quantity = parseInt(change);
    }
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function goToCheckout() {
    if (cart.length > 0) {
        window.location.href = '/checkout.html';
    }
}
