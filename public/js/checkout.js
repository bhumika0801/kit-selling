function placeOrder() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    
    if (!name || !phone || !address) {
        alert('Please fill all fields');
        return;
    }
    
    // Simulate payment
    showToast('✅ Order confirmed! Order ID: ORD-12345');
    localStorage.removeItem('cart');
    
    setTimeout(() => {
        window.location.href = '/dashboard.html';
    }, 2000);
}
