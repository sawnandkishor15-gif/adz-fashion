// ==========================================
// CHECKOUT & REAL ORDER API (checkout.js)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
        // 1. ROUTE GUARD: Check user login
            const user = Auth.getUser();
                const token = Auth.getToken();
                    
                        if (!user || !token) {
                                alert('Please login to continue with checkout.');
                                        window.location.href = 'login.html';
                                                return;
                                                    }

                                                        // 2. Load Cart Data
                                                            const cart = JSON.parse(localStorage.getItem('cart')) || [];
                                                                if (cart.length === 0) {
                                                                        window.location.href = 'shop.html';
                                                                                return;
                                                                                    }

                                                                                        // 3. Populate Summary & User Info
                                                                                            document.getElementById('chk-name').value = user.name;
                                                                                                
                                                                                                    let totalAmount = 0;
                                                                                                        cart.forEach(item => totalAmount += item.price * item.qty);
                                                                                                            
                                                                                                                document.getElementById('checkout-item-count').innerText = `${cart.length} items in cart`;
                                                                                                                    document.getElementById('checkout-total').innerText = `₹${totalAmount}`;

                                                                                                                        // 4. Handle REAL Order Placement
                                                                                                                            const checkoutForm = document.getElementById('checkout-form');
                                                                                                                                
                                                                                                                                    checkoutForm.addEventListener('submit', async (e) => {
                                                                                                                                            e.preventDefault();

                                                                                                                                                    const btn = checkoutForm.querySelector('button');
                                                                                                                                                            btn.innerText = 'Processing Securely...';
                                                                                                                                                                    btn.style.opacity = '0.7';
                                                                                                                                                                            btn.disabled = true;

                                                                                                                                                                                    // Payload for Database
                                                                                                                                                                                            const orderData = {
                                                                                                                                                                                                        shippingAddress: document.getElementById('chk-address').value,
                                                                                                                                                                                                                    phone: document.getElementById('chk-phone').value,
                                                                                                                                                                                                                                paymentMethod: document.getElementById('chk-payment').value,
                                                                                                                                                                                                                                            items: cart,
                                                                                                                                                                                                                                                        totalAmount: totalAmount
                                                                                                                                                                                                                                                                };

                                                                                                                                                                                                                                                                        // Call Backend API
                                                                                                                                                                                                                                                                                const response = await fetchAPI('/orders', {
                                                                                                                                                                                                                                                                                            method: 'POST',
                                                                                                                                                                                                                                                                                                        body: JSON.stringify(orderData),
                                                                                                                                                                                                                                                                                                                    headers: {
                                                                                                                                                                                                                                                                                                                                    'Authorization': `Bearer ${token}` // Security guard ke liye pass
                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                                if (response.ok) {
                                                                                                                                                                                                                                                                                                                                                                            alert(`🎉 Order Placed Successfully!\n\nThank you, ${user.name.split(' ')[0]}. Your order of ₹${totalAmount} has been saved.`);
                                                                                                                                                                                                                                                                                                                                                                                        localStorage.removeItem('cart'); // Cart khali karo
                                                                                                                                                                                                                                                                                                                                                                                                    window.location.href = 'orders.html'; // Seedha My Orders page par bhejo
                                                                                                                                                                                                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                                                                                                                                                                                                        alert('Failed to place order. Please try again.');
                                                                                                                                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                                                                                                                                                                        
                                                                                                                                                                                                                                                                                                                                                                                                                                    btn.innerText = 'Place Order Now';
                                                                                                                                                                                                                                                                                                                                                                                                                                                btn.style.opacity = '1';
                                                                                                                                                                                                                                                                                                                                                                                                                                                            btn.disabled = false;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        });
