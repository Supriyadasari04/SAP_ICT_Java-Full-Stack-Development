        const menuData = [
            {
                id: 1,
                name: "Idli Sambar (2 pcs)",
                description: "Soft rice cakes served with lentil sambar and coconut chutney",
                price: 60,
                category: "breakfast",
                tags: ["veg", "popular"],
                image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 2,
                name: "Masala Dosa",
                description: "Crispy rice crepe filled with spiced potato filling",
                price: 85,
                category: "breakfast",
                tags: ["veg", "spicy"],
                image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            {
                id: 3,
                name: "Pesarattu Upma",
                description: "Green gram dosa served with upma, a traditional Andhra breakfast",
                price: 90,
                category: "breakfast",
                tags: ["veg", "special"],
                image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 4,
                name: "Poori Bhaji",
                description: "Deep fried bread served with potato curry",
                price: 70,
                category: "breakfast",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1633945274418-b8d491b6d447?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
            },
            
            {
                id: 5,
                name: "Andhra Special Meal",
                description: "Rice with sambar, rasam, curd, 2 veg curries, papad, pickle & sweet",
                price: 180,
                category: "meals",
                tags: ["veg", "popular", "special"],
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80"
            },
            {
                id: 6,
                name: "Chicken Biryani",
                description: "Fragrant basmati rice cooked with tender chicken and aromatic spices",
                price: 220,
                category: "meals",
                tags: ["nonveg", "spicy", "popular"],
                image: "https://images.unsplash.com/photo-1631452779511-9b2f5a1b3b3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 7,
                name: "Mutton Biryani",
                description: "Hyderabadi style biryani with tender mutton pieces and saffron",
                price: 280,
                category: "meals",
                tags: ["nonveg", "special"],
                image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            {
                id: 8,
                name: "Veg Thali",
                description: "Complete meal with rice, roti, dal, 2 veggies, raita, salad & sweet",
                price: 150,
                category: "meals",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            
            {
                id: 9,
                name: "Mirchi Bajji",
                description: "Spicy chili fritters served with peanut chutney",
                price: 65,
                category: "tiffins",
                tags: ["veg", "spicy"],
                image: "https://images.unsplash.com/photo-1604329760661-e71dc83a6e07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
            },
            {
                id: 10,
                name: "Punugulu",
                description: "Crispy lentil fritters, a popular Andhra snack",
                price: 70,
                category: "tiffins",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            {
                id: 11,
                name: "Bonda",
                description: "Deep fried potato balls served with coconut chutney",
                price: 60,
                category: "tiffins",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80"
            },
            {
                id: 12,
                name: "Onion Pakoda",
                description: "Crispy onion fritters perfect with evening tea",
                price: 65,
                category: "tiffins",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            
            {
                id: 13,
                name: "Gongura Chicken",
                description: "Andhra specialty - chicken cooked with sorrel leaves",
                price: 240,
                category: "curries",
                tags: ["nonveg", "spicy", "special"],
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1971&q=80"
            },
            {
                id: 14,
                name: "Chepala Pulusu",
                description: "Andhra style fish curry in tamarind gravy",
                price: 260,
                category: "curries",
                tags: ["nonveg", "spicy"],
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2081&q=80"
            },
            {
                id: 15,
                name: "Bendakaya Fry",
                description: "Stir fried okra with spices, a Telugu favorite",
                price: 120,
                category: "curries",
                tags: ["veg", "spicy"],
                image: "https://images.unsplash.com/photo-1631452779511-9b2f5a1b3b3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 16,
                name: "Palak Paneer",
                description: "Cottage cheese cubes in spinach gravy",
                price: 160,
                category: "curries",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1604329760661-e71dc83a6e07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
            },
            
            {
                id: 17,
                name: "Gulab Jamun (2 pcs)",
                description: "Deep fried milk solids in sugar syrup",
                price: 50,
                category: "sweets",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 18,
                name: "Double Ka Meetha",
                description: "Hyderabadi bread pudding dessert",
                price: 80,
                category: "sweets",
                tags: ["veg", "special"],
                image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            {
                id: 19,
                name: "Pootharekulu",
                description: "Traditional Andhra sweet made with rice paper and sugar",
                price: 100,
                category: "sweets",
                tags: ["veg", "special"],
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
            },
            {
                id: 20,
                name: "Badam Milk",
                description: "Traditional almond milk with saffron and cardamom",
                price: 60,
                category: "sweets",
                tags: ["veg"],
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80"
            }
        ];

        let cart = JSON.parse(localStorage.getItem('sampradayaCart')) || [];
        let currentCategory = 'all';

        const menuItemsContainer = document.getElementById('menu-items');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountElement = document.getElementById('cart-count');
        const subtotalElement = document.getElementById('subtotal');
        const taxElement = document.getElementById('tax');
        const deliveryElement = document.getElementById('delivery');
        const totalElement = document.getElementById('total');
        const clearCartButton = document.getElementById('clear-cart');
        const checkoutButton = document.getElementById('checkout-btn');
        const categoryButtons = document.querySelectorAll('.category-btn');
        const toastElement = document.getElementById('toast');
        const toastMessageElement = document.getElementById('toast-message');

        function init() {
            renderMenuItems();
            updateCart();
            setupEventListeners();
        }

        function renderMenuItems() {
            menuItemsContainer.innerHTML = '';
            
            const filteredItems = currentCategory === 'all' 
                ? menuData 
                : menuData.filter(item => item.category === currentCategory);
            
            if (filteredItems.length === 0) {
                menuItemsContainer.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #777;">
                        <i class="fas fa-utensils" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                        <h3>No items found in this category</h3>
                        <p>Please select another category</p>
                    </div>
                `;
                return;
            }
            
            filteredItems.forEach(item => {
                const cartItem = cart.find(cartItem => cartItem.id === item.id);
                const quantity = cartItem ? cartItem.quantity : 0;
                
                const badge = item.tags.includes('popular') ? '<span class="item-badge">Popular</span>' : 
                              item.tags.includes('special') ? '<span class="item-badge">Special</span>' : '';
                
                const menuItemElement = document.createElement('div');
                menuItemElement.className = 'menu-item';
                menuItemElement.innerHTML = `
                    <div class="item-image" style="background-image: url('${item.image}')">
                        ${badge}
                    </div>
                    <div class="item-content">
                        <div class="item-header">
                            <h3 class="item-title">${item.name}</h3>
                            <div class="item-price">₹${item.price}</div>
                        </div>
                        <p class="item-description">${item.description}</p>
                        <div class="item-footer">
                            <div class="item-tags">
                                ${item.tags.map(tag => {
                                    if (tag === 'veg') return '<span style="color: #4CAF50; font-weight: bold;">● Veg</span>';
                                    if (tag === 'nonveg') return '<span style="color: #c62828; font-weight: bold;">● Non-Veg</span>';
                                    if (tag === 'spicy') return '<span style="color: #FF9800; font-weight: bold;">🌶 Spicy</span>';
                                    return '';
                                }).join(' ')}
                            </div>
                            ${quantity === 0 ? 
                                `<button class="add-to-cart" data-id="${item.id}">
                                    <i class="fas fa-plus"></i> Add
                                </button>` : 
                                `<div class="quantity-controls">
                                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                    <span class="quantity">${quantity}</span>
                                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                                </div>`
                            }
                        </div>
                    </div>
                `;
                
                menuItemsContainer.appendChild(menuItemElement);
            });
            
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.target.closest('.add-to-cart').dataset.id);
                    addToCart(id);
                });
            });
            
            document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.target.closest('.quantity-btn').dataset.id);
                    updateCartItem(id, -1);
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.target.closest('.quantity-btn').dataset.id);
                    updateCartItem(id, 1);
                });
            });
        }

        function addToCart(id) {
            const item = menuData.find(item => item.id === id);
            const existingItem = cart.find(cartItem => cartItem.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: 1
                });
            }
            
            saveCart();
            updateCart();
            renderMenuItems();
            showToast(`${item.name} added to cart`);
        }

        function updateCartItem(id, change) {
            const itemIndex = cart.findIndex(item => item.id === id);
            
            if (itemIndex !== -1) {
                cart[itemIndex].quantity += change;
                
                if (cart[itemIndex].quantity <= 0) {
                    const itemName = cart[itemIndex].name;
                    cart.splice(itemIndex, 1);
                    showToast(`${itemName} removed from cart`);
                } else {
                    showToast(`Quantity updated`);
                }
                
                saveCart();
                updateCart();
                renderMenuItems();
            }
        }
        function updateCart() {
            cartItemsContainer.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="cart-empty">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                        <p>Add items from the menu</p>
                    </div>
                `;
            } else {
                cart.forEach(item => {
                    const cartItemElement = document.createElement('div');
                    cartItemElement.className = 'cart-item';
                    cartItemElement.innerHTML = `
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₹${(item.price * item.quantity)}</div>
                        </div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="cart-item-quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            <button class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    cartItemsContainer.appendChild(cartItemElement);
                });
                
                document.querySelectorAll('.cart-item .quantity-btn.minus').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.target.closest('.quantity-btn').dataset.id);
                        updateCartItem(id, -1);
                    });
                });
                
                document.querySelectorAll('.cart-item .quantity-btn.plus').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.target.closest('.quantity-btn').dataset.id);
                        updateCartItem(id, 1);
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.target.closest('.remove-item').dataset.id);
                        const itemIndex = cart.findIndex(item => item.id === id);
                        
                        if (itemIndex !== -1) {
                            const itemName = cart[itemIndex].name;
                            cart.splice(itemIndex, 1);
                            saveCart();
                            updateCart();
                            renderMenuItems();
                            showToast(`${itemName} removed from cart`);
                        }
                    });
                });
            }
            
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.05; 
            const delivery = subtotal > 0 ? (subtotal >= 300 ? 0 : 30) : 0;
            const total = subtotal + tax + delivery;
            
            cartCountElement.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
            subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
            taxElement.textContent = `₹${tax.toFixed(2)}`;
            deliveryElement.textContent = subtotal > 0 ? `₹${delivery.toFixed(2)}` : '₹0.00';
            totalElement.textContent = `₹${total.toFixed(2)}`;
            
            const deliveryMessage = document.querySelector('.order-summary p');
            if (subtotal >= 300 && subtotal > 0) {
                deliveryMessage.textContent = "🎉 You've qualified for free delivery!";
                deliveryMessage.style.color = "var(--accent-color)";
            } else if (subtotal > 0) {
                deliveryMessage.textContent = `Add ₹${(300 - subtotal).toFixed(2)} more for free delivery`;
                deliveryMessage.style.color = "#666";
            }
            
            checkoutButton.disabled = cart.length === 0;
            checkoutButton.style.opacity = cart.length === 0 ? '0.7' : '1';
            checkoutButton.style.cursor = cart.length === 0 ? 'not-allowed' : 'pointer';
        }

        function saveCart() {
            localStorage.setItem('sampradayaCart', JSON.stringify(cart));
        }

        function clearCart() {
            if (cart.length === 0) return;
            
            if (confirm("Are you sure you want to clear your cart?")) {
                cart = [];
                saveCart();
                updateCart();
                renderMenuItems();
                showToast("Cart cleared");
            }
        }

        function showToast(message) {
            toastMessageElement.textContent = message;
            toastElement.classList.add('show');
            
            setTimeout(() => {
                toastElement.classList.remove('show');
            }, 3000);
        }

        function setupEventListeners() {
            categoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    
                    currentCategory = button.dataset.category;
                    renderMenuItems()
                    
                    document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            });
            
            clearCartButton.addEventListener('click', clearCart);
            
            checkoutButton.addEventListener('click', () => {
                if (cart.length === 0) return;
                
                const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const tax = subtotal * 0.05;
                const delivery = subtotal >= 300 ? 0 : 30;
                const total = subtotal + tax + delivery;
                
                const orderSummary = cart.map(item => 
                    `${item.quantity}x ${item.name}: ₹${(item.price * item.quantity)}`
                ).join('\n');
                
                const message = `Thank you for ordering from Sampradaya Tiffin Center!\n\nORDER SUMMARY:\n${orderSummary}\n\nSubtotal: ₹${subtotal.toFixed(2)}\nGST (5%): ₹${tax.toFixed(2)}\nDelivery: ₹${delivery.toFixed(2)}\nTotal: ₹${total.toFixed(2)}\n\nYour order will be delivered in 30-45 minutes!\n\nPlease call +91 98765 43210 for any queries.`;
                
                alert(message);
                showToast("Order placed successfully! Delivery in 30-45 minutes.");
                
                cart = [];
                saveCart();
                updateCart();
                renderMenuItems();
            });
            
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        document.addEventListener('DOMContentLoaded', init);