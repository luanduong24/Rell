document.addEventListener('DOMContentLoaded', () => {
    const showLoginBtn = document.getElementById('show-login');
    const showRegisterBtn = document.getElementById('show-register');
    const showProductsBtn = document.getElementById('show-products');
    const showCartBtn = document.getElementById('show-cart');
    const userDisplay = document.getElementById('user-display');
    const currentUsernameSpan = document.getElementById('current-username');
    const logoutBtn = document.getElementById('logout-btn');
    const adminPanelLink = document.getElementById('admin-panel-link');
    const showAdminPanelBtn = document.getElementById('show-admin-panel');
    const showAboutBtn = document.getElementById('show-about');
    const showContactBtn = document.getElementById('show-contact');

    const authSection = document.getElementById('auth-section');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const productsSection = document.getElementById('products-section');
    const cartSection = document.getElementById('cart-section');
    const adminSection = document.getElementById('admin-section');
    const invoiceSection = document.getElementById('invoice-section'); // New
    const aboutSection = document.getElementById('about-section'); // New - Ensure this is declared
    const contactSection = document.getElementById('contact-section'); // New - Ensure this is declared

    const loginButton = document.getElementById('login-button');
    const registerButton = document.getElementById('register-button');
    const loginUsernameInput = document.getElementById('login-username');
    const loginPasswordInput = document.getElementById('login-password');
    const registerUsernameInput = document.getElementById('register-username');
    const registerPasswordInput = document.getElementById('register-password');
    const loginMessage = document.getElementById('login-message');
    const registerMessage = document.getElementById('register-message');

    const productListDiv = document.getElementById('product-list');
    const cartItemsDiv = document.getElementById('cart-items');
    const cartCountSpan = document.getElementById('cart-count');
    const cartTotalSpan = document.getElementById('cart-total');
    const checkoutButton = document.getElementById('checkout-button');

    const adminTabButtons = document.querySelectorAll('.admin-tabs .tab-button');
    const adminTabContents = document.querySelectorAll('.admin-tab-content');
    const addProductForm = document.getElementById('add-product-form');
    const productNameInput = document.getElementById('product-name');
    const productPriceInput = document.getElementById('product-price');
    const productImageInput = document.getElementById('product-image');
    const addProductMessage = document.getElementById('add-product-message');
    const adminProductListDiv = document.getElementById('admin-product-list');
    const adminUserListDiv = document.getElementById('admin-user-list');
    const adminOrderListDiv = document.getElementById('admin-order-list'); // New
    const totalRevenueSpan = document.getElementById('total-revenue'); // New
    const totalOrdersSpan = document.getElementById('total-orders'); // New
    const mostPopularProductSpan = document.getElementById('most-popular-product'); // New
    const leastPopularProductSpan = document.getElementById('least-popular-product'); // New

    // Edit Product Form Elements
    const editProductForm = document.getElementById('edit-product-form');
    const editProductIdInput = document.getElementById('edit-product-id');
    const editProductNameInput = document.getElementById('edit-product-name');
    const editProductPriceInput = document.getElementById('edit-product-price');
    const editProductImageInput = document.getElementById('edit-product-image');
    const updateProductButton = document.getElementById('update-product-button');
    const cancelEditButton = document.getElementById('cancel-edit-button');
    const editProductMessage = document.getElementById('edit-product-message');

    // Invoice Elements
    const invoiceOrderIdSpan = document.getElementById('invoice-order-id');
    const invoiceDateSpan = document.getElementById('invoice-date');
    const invoiceCustomerSpan = document.getElementById('invoice-customer');
    const invoiceItemsList = document.getElementById('invoice-items-list');
    const invoiceTotalSpan = document.getElementById('invoice-total');
    const printInvoiceButton = document.getElementById('print-invoice-button');
    const backToProductsButton = document.getElementById('back-to-products-button');

    // Contact Form Elements
    const contactForm = document.getElementById('contact-form');
    const contactNameInput = document.getElementById('name');
    const contactEmailInput = document.getElementById('email');
    const contactSubjectInput = document.getElementById('subject');
    const contactMessageInput = document.getElementById('message');
    const formMessageDiv = document.getElementById('form-message');

    // Chatbot Elements (Modal)
    const openChatbotBtn = document.getElementById('open-chatbot-btn');
    const closeChatbotBtn = document.getElementById('close-chatbot-btn');
    const chatbotModal = document.getElementById('chatbot-modal');
    const chatMessagesDiv = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendChatButton = document.getElementById('send-chat-button');

    let currentUser = null;
    let cart = []; // Each item in cart will now have { product, quantity }

    // Function to save cart to session storage
    function saveCart() {
        sessionStorage.setItem('cart', JSON.stringify(cart));
    }

    // Function to load cart from session storage
    function loadCart() {
        const storedCart = sessionStorage.getItem('cart');
        if (storedCart) {
            cart = JSON.parse(storedCart);
        }
    }

    // Function to save user to session storage
    function saveUser(user) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        currentUser = user;
        updateAuthUI();
    }

    // Function to load user from session storage
    function loadUser() {
        const storedUser = sessionStorage.getItem('currentUser');
        if (storedUser) {
            currentUser = JSON.parse(storedUser);
        }
    }

    // Function to clear session storage on logout
    function clearSession() {
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('cart');
        currentUser = null;
        cart = [];
    }

    function showSection(section) {
        // Save cart state before navigating to a new section (which might trigger a page reload in a multi-page app)
        saveCart();
        authSection.classList.add('hidden');
        productsSection.classList.add('hidden');
        cartSection.classList.add('hidden');
        adminSection.classList.add('hidden');
        invoiceSection.classList.add('hidden');
        aboutSection.classList.add('hidden');
        contactSection.classList.add('hidden');
        // Ensure chatbot modal is hidden when other sections are shown
        chatbotModal.classList.remove('show');
        section.classList.remove('hidden');
    }

    function updateCartCount() {
        cartCountSpan.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }

    function calculateCartTotal() {
        return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0).toFixed(2);
    }

    function updateAuthUI() {
        if (currentUser) {
            userDisplay.classList.remove('hidden');
            currentUsernameSpan.textContent = currentUser.username;
            showLoginBtn.classList.add('hidden');
            showRegisterBtn.classList.add('hidden');
            if (currentUser.role === 'admin') {
                adminPanelLink.classList.remove('hidden');
            } else {
                adminPanelLink.classList.add('hidden');
            }
        } else {
            userDisplay.classList.add('hidden');
            showLoginBtn.classList.remove('hidden');
            showRegisterBtn.classList.remove('hidden');
            adminPanelLink.classList.add('hidden');
        }
    }

    async function checkSession() {
        try {
            const response = await fetch('http://localhost:3000/check-session');
            const data = await response.json();
            if (data.loggedIn) {
                saveUser(data.user); // Update currentUser from server session
            } else {
                clearSession(); // Clear client-side session if server says not logged in
            }
            updateAuthUI();
        } catch (error) {
            console.error('Error checking session:', error);
            clearSession();
            updateAuthUI();
        }
    }

    async function fetchProducts() {
        try {
            const response = await fetch('http://localhost:3000/products');
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    }

    async function renderProducts() {
        productListDiv.innerHTML = '';
        const products = await fetchProducts();
        products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.classList.add('product-item');
            productItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button data-id="${product.id}">Add to Cart</button>
            `;
            productListDiv.appendChild(productItem);
        });

        productListDiv.querySelectorAll('.product-item button').forEach(button => {
            button.addEventListener('click', (e) => {
                if (!currentUser) {
                    alert('Please login to add items to cart.');
                    showSection(authSection);
                    loginForm.classList.remove('hidden');
                    registerForm.classList.add('hidden');
                    return;
                }
                const productId = parseInt(e.target.dataset.id);
                const productToAdd = products.find(p => p.id === productId);
                if (productToAdd) {
                    const existingCartItem = cart.find(item => item.product.id === productId);
                    if (existingCartItem) {
                        existingCartItem.quantity++;
                    } else {
                        cart.push({ product: productToAdd, quantity: 1 });
                    }
                    updateCartCount();
                    saveCart(); // Save cart after modification
                    alert(`${productToAdd.name} added to cart!`);
                }
            });
        });
    }

    function renderCart() {
        cartItemsDiv.innerHTML = '';
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <span>${item.product.name} - $${item.product.price.toFixed(2)} x ${item.quantity}</span>
                    <button class="remove-from-cart-btn" data-id="${item.product.id}">Remove</button>
                    <button class="increase-quantity-btn" data-id="${item.product.id}">+</button>
                    <button class="decrease-quantity-btn" data-id="${item.product.id}">-</button>
                `;
                cartItemsDiv.appendChild(cartItem);
            });
        }
        cartTotalSpan.textContent = calculateCartTotal();

        cartItemsDiv.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                cart = cart.filter(item => item.product.id !== productId);
                updateCartCount();
                saveCart(); // Save cart after modification
                renderCart();
            });
        });

        cartItemsDiv.querySelectorAll('.increase-quantity-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const cartItem = cart.find(item => item.product.id === productId);
                if (cartItem) {
                    cartItem.quantity++;
                    updateCartCount();
                    saveCart(); // Save cart after modification
                    renderCart();
                }
            });
        });

        cartItemsDiv.querySelectorAll('.decrease-quantity-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const cartItem = cart.find(item => item.product.id === productId);
                if (cartItem && cartItem.quantity > 1) {
                    cartItem.quantity--;
                    updateCartCount();
                    saveCart(); // Save cart after modification
                    renderCart();
                } else if (cartItem && cartItem.quantity === 1) {
                    cart = cart.filter(item => item.product.id !== productId);
                    updateCartCount();
                    saveCart(); // Save cart after modification
                    renderCart();
                }
            });
        });
    }

    async function renderAdminProducts() {
        adminProductListDiv.innerHTML = '';
        const products = await fetchProducts();
        if (products.length === 0) {
            adminProductListDiv.innerHTML = '<p>No products available.</p>';
            return;
        }
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product-item'); // Re-using product-item style
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Price: $${product.price.toFixed(2)}</p>
                <button class="edit-product-btn" data-id="${product.id}">Edit</button>
                <button class="delete-product-btn" data-id="${product.id}">Delete</button>
            `;
            adminProductListDiv.appendChild(productDiv);
        });

        adminProductListDiv.querySelectorAll('.delete-product-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const productId = parseInt(e.target.dataset.id);
                if (confirm('Are you sure you want to delete this product?')) {
                    try {
                        const response = await fetch(`http://localhost:3000/products/${productId}`, {
                            method: 'DELETE',
                            headers: {
                                'X-User-Role': currentUser.role // Send role for authorization
                            }
                        });
                        if (response.ok) {
                            alert('Product deleted successfully!');
                            renderAdminProducts(); // Re-render list
                            renderProducts(); // Update main product list
                        } else {
                            const data = await response.json();
                            alert(`Failed to delete product: ${data.message}`);
                        }
                    } catch (error) {
                        console.error('Error deleting product:', error);
                        alert('An error occurred while deleting the product.');
                    }
                }
            });
        });

        adminProductListDiv.querySelectorAll('.edit-product-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const productId = parseInt(e.target.dataset.id);
                const products = await fetchProducts(); // Fetch products again to get the latest data
                const productToEdit = products.find(p => p.id === productId);

                if (productToEdit) {
                    editProductIdInput.value = productToEdit.id;
                    editProductNameInput.value = productToEdit.name;
                    editProductPriceInput.value = productToEdit.price;
                    editProductImageInput.value = productToEdit.image;

                    addProductForm.classList.add('hidden');
                    editProductForm.classList.remove('hidden');
                    editProductMessage.textContent = ''; // Clear previous messages
                }
            });
        });
    }

    async function renderAdminUsers() {
        adminUserListDiv.innerHTML = '';
        try {
            const response = await fetch('http://localhost:3000/users', {
                headers: {
                    'X-User-Role': currentUser.role // Send role for authorization
                }
            });
            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }
            const users = await response.json();
            if (users.length === 0) {
                adminUserListDiv.innerHTML = '<p>No users registered.</p>';
                return;
            }
            users.forEach(user => {
                const userDiv = document.createElement('div');
                userDiv.classList.add('user-item');
                userDiv.innerHTML = `
                    <span>Username: ${user.username} (Role: ${user.role})</span>
                    ${user.username !== currentUser.username ? `<button class="delete-user-btn" data-username="${user.username}">Delete</button>` : ''}
                `;
                adminUserListDiv.appendChild(userDiv);
            });

            adminUserListDiv.querySelectorAll('.delete-user-btn').forEach(button => {
                button.addEventListener('click', async (e) => {
                    const usernameToDelete = e.target.dataset.username;
                    if (confirm(`Are you sure you want to delete user "${usernameToDelete}"?`)) {
                        try {
                            const response = await fetch(`http://localhost:3000/users/${usernameToDelete}`, {
                                method: 'DELETE',
                                headers: {
                                    'X-User-Role': currentUser.role // Send role for authorization
                                }
                            });
                            if (response.ok) {
                                alert('User deleted successfully!');
                                renderAdminUsers(); // Re-render list
                            } else {
                                const data = await response.json();
                                alert(`Failed to delete user: ${data.message}`);
                            }
                        } catch (error) {
                            console.error('Error deleting user:', error);
                            alert('An error occurred while deleting the user.');
                        }
                    }
                });
            });

        } catch (error) {
            console.error('Error fetching users:', error);
            adminUserListDiv.innerHTML = `<p style="color:red;">Error loading users: ${error.message}</p>`;
        }
    }

    // Navigation
    showLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(authSection);
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    });

    showRegisterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(authSection);
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });

    showProductsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(productsSection);
        renderProducts();
    });

    showCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(cartSection);
        renderCart();
    });

    showAdminPanelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentUser && currentUser.role === 'admin') {
            showSection(adminSection);
            // Default to product management tab
            adminTabButtons[0].click();
        } else {
            alert('You do not have administrative privileges.');
            showSection(productsSection);
        }
    });

    showAboutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(aboutSection);
    });

    showContactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(contactSection);
    });

    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3000/logout', {
                method: 'POST'
            });
            if (response.ok) {
                clearSession(); // Clear client-side session
                updateAuthUI();
                updateCartCount();
                showSection(productsSection); // Redirect to products after logout
                renderProducts(); // Re-render products in case admin added/deleted
                alert('Logged out successfully.');
            } else {
                const data = await response.json();
                alert(`Logout failed: ${data.message}`);
            }
        } catch (error) {
            console.error('Error during logout:', error);
            alert('An error occurred during logout. Please try again.');
        }
    });

    // Auth Logic
    loginButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const username = loginUsernameInput.value;
        const password = loginPasswordInput.value;

        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            const data = await response.json();
            if (response.ok) {
                loginMessage.textContent = data.message;
                loginMessage.style.color = 'green';
                saveUser(data.user); // Save current user to session storage
                setTimeout(() => {
                    showSection(productsSection); // Redirect to products after login
                    renderProducts();
                }, 1000);
            } else {
                loginMessage.textContent = data.message;
                loginMessage.style.color = 'red';
            }
        } catch (error) {
            console.error('Error:', error);
            loginMessage.textContent = 'An error occurred. Please try again.';
            loginMessage.style.color = 'red';
        }
    });

    registerButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const username = registerUsernameInput.value;
        const password = registerPasswordInput.value;

        try {
            const response = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            const data = await response.json();
            if (response.ok) {
                registerMessage.textContent = data.message;
                registerMessage.style.color = 'green';
                setTimeout(() => {
                    loginForm.classList.remove('hidden');
                    registerForm.classList.add('hidden');
                    loginUsernameInput.value = username;
                    registerUsernameInput.value = '';
                    registerPasswordInput.value = '';
                    registerMessage.textContent = '';
                }, 1000);
            } else {
                registerMessage.textContent = data.message;
                registerMessage.style.color = 'red';
            }
        } catch (error) {
            console.error('Error:', error);
            registerMessage.textContent = 'An error occurred. Please try again.';
            registerMessage.style.color = 'red';
        }
    });

    checkoutButton.addEventListener('click', async () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Add some items before checking out.');
            return;
        }

        if (!currentUser) {
            alert('Please login to place an order.');
            showSection(authSection);
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
            return;
        }

        const orderTotal = parseFloat(calculateCartTotal());
        try {
            const response = await fetch('http://localhost:3000/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: currentUser.username,
                    items: cart.map(item => ({ id: item.product.id, name: item.product.name, price: item.product.price, quantity: item.quantity })),
                    total: orderTotal
                }),
            });

            const data = await response.json();
            if (response.ok) {
                // alert(`Checking out with total: $${orderTotal}. ${data.message}`);
                cart = []; // Clear cart after checkout
                saveCart(); // Save empty cart
                updateCartCount();
                renderCart(); // Re-render cart to show it's empty
                showInvoice(data.order); // Show invoice instead of redirecting to products
            } else {
                alert(`Order failed: ${data.message}`);
            }
        } catch (error) {
            console.error('Error placing order:', error);
            alert('An error occurred while placing your order. Please try again.');
        }
    });

    // Admin Panel Logic
    adminTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            adminTabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            adminTabContents.forEach(content => content.classList.add('hidden'));
            const targetTab = document.getElementById(button.dataset.tab);
            targetTab.classList.remove('hidden');

            if (button.dataset.tab === 'manage-products') {
                renderAdminProducts();
            } else if (button.dataset.tab === 'manage-users') {
                renderAdminUsers();
            } else if (button.dataset.tab === 'order-reports') {
                renderOrderReports();
            } else if (button.dataset.tab === 'statistical-reports') {
                renderStatisticalReports();
            }
        });
    });

    addProductForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = productNameInput.value;
        const price = parseFloat(productPriceInput.value);
        const image = productImageInput.value;

        if (!name || isNaN(price) || !image) {
            addProductMessage.textContent = 'Please fill in all product fields correctly.';
            addProductMessage.style.color = 'red';
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-User-Role': currentUser.role // Send role for authorization
                },
                body: JSON.stringify({ name, price, image }),
            });
            const data = await response.json();
            if (response.ok) {
                addProductMessage.textContent = data.message;
                addProductMessage.style.color = 'green';
                productNameInput.value = '';
                productPriceInput.value = '';
                productImageInput.value = '';
                renderAdminProducts(); // Re-render admin product list
                renderProducts(); // Update main product list
            } else {
                addProductMessage.textContent = data.message;
                addProductMessage.style.color = 'red';
            }
        } catch (error) {
            console.error('Error adding product:', error);
            addProductMessage.textContent = 'An error occurred while adding the product.';
            addProductMessage.style.color = 'red';
        }
    });

    updateProductButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const id = parseInt(editProductIdInput.value);
        const name = editProductNameInput.value;
        const price = parseFloat(editProductPriceInput.value);
        const image = editProductImageInput.value;

        if (!name || isNaN(price) || !image) {
            editProductMessage.textContent = 'Please fill in all product fields correctly.';
            editProductMessage.style.color = 'red';
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-User-Role': currentUser.role // Send role for authorization
                },
                body: JSON.stringify({ name, price, image }),
            });
            const data = await response.json();
            if (response.ok) {
                editProductMessage.textContent = data.message;
                editProductMessage.style.color = 'green';
                // Hide edit form, show add form
                editProductForm.classList.add('hidden');
                addProductForm.classList.remove('hidden');
                renderAdminProducts(); // Re-render admin product list
                renderProducts(); // Update main product list
            } else {
                editProductMessage.textContent = data.message;
                editProductMessage.style.color = 'red';
            }
        } catch (error) {
            console.error('Error updating product:', error);
            editProductMessage.textContent = 'An error occurred while updating the product.';
            editProductMessage.style.color = 'red';
        }
    });

    cancelEditButton.addEventListener('click', () => {
        editProductForm.classList.add('hidden');
        addProductForm.classList.remove('hidden');
        editProductMessage.textContent = '';
    });

    // Initial render
    loadUser(); // Load user from session storage
    loadCart(); // Load cart from session storage
    checkSession(); // Verify session with server
    showSection(productsSection); // Show products by default
    renderProducts();
    updateCartCount();
    // updateAuthUI() is called by checkSession()

    async function fetchOrders() {
        try {
            const response = await fetch('http://localhost:3000/orders', {
                headers: {
                    'X-User-Role': currentUser.role
                }
            });
            if (!response.ok) {
                throw new Error('Failed to fetch orders');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching orders:', error);
            return [];
        }
    }

    async function renderOrderReports() {
        adminOrderListDiv.innerHTML = '';
        try {
            const orders = await fetchOrders();
            if (orders.length === 0) {
                adminOrderListDiv.innerHTML = '<p>No orders placed yet.</p>';
                return;
            }

            const table = document.createElement('table');
            table.innerHTML = `
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Username</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                </tbody>
            `;
            const tbody = table.querySelector('tbody');

            orders.forEach(order => {
                const row = tbody.insertRow();
                row.insertCell().textContent = order.id;
                row.insertCell().textContent = order.username;
                row.insertCell().textContent = order.items.map(item => `${item.name} ($${item.price.toFixed(2)})`).join(', ');
                row.insertCell().textContent = `$${order.total.toFixed(2)}`;
                row.insertCell().textContent = new Date(order.date).toLocaleString();
            });
            adminOrderListDiv.appendChild(table);

        } catch (error) {
            adminOrderListDiv.innerHTML = `<p style="color:red;">Error loading order reports: ${error.message}</p>`;
        }
    }

    async function renderStatisticalReports() {
        try {
            const orders = await fetchOrders();
            let totalRevenue = 0;
            let totalOrders = orders.length;
            const productSales = {}; // { productId: count }

            orders.forEach(order => {
                totalRevenue += order.total;
                order.items.forEach(item => {
                    productSales[item.id] = (productSales[item.id] || 0) + 1;
                });
            });

            totalRevenueSpan.textContent = totalRevenue.toFixed(2);
            totalOrdersSpan.textContent = totalOrders;

            const products = await fetchProducts(); // Get product names for display

            let mostPopular = { product: 'N/A', count: 0 };
            let leastPopular = { product: 'N/A', count: Infinity };

            if (Object.keys(productSales).length > 0) {
                for (const productId in productSales) {
                    const count = productSales[productId];
                    const product = products.find(p => p.id === parseInt(productId));
                    const productName = product ? product.name : `Product ID ${productId}`;

                    if (count > mostPopular.count) {
                        mostPopular = { product: productName, count: count };
                    }
                    if (count < leastPopular.count) {
                        leastPopular = { product: productName, count: count };
                    }
                }
            } else {
                leastPopular = { product: 'N/A', count: 0 }; // No sales, so no least popular
            }

            mostPopularProductSpan.textContent = mostPopular.product !== 'N/A' ? `${mostPopular.product} (${mostPopular.count} sales)` : 'N/A';
            leastPopularProductSpan.textContent = leastPopular.product !== 'N/A' ? `${leastPopular.product} (${leastPopular.count} sales)` : 'N/A';

        } catch (error) {
            console.error('Error generating statistical reports:', error);
            totalRevenueSpan.textContent = 'Error';
            totalOrdersSpan.textContent = 'Error';
            mostPopularProductSpan.textContent = 'Error';
            leastPopularProductSpan.textContent = 'Error';
        }
    }

    function showInvoice(order) {
        showSection(invoiceSection);
        invoiceOrderIdSpan.textContent = order.id;
        invoiceDateSpan.textContent = new Date(order.date).toLocaleString();
        invoiceCustomerSpan.textContent = order.username;
        invoiceTotalSpan.textContent = order.total.toFixed(2);

        invoiceItemsList.innerHTML = '';
        order.items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - $${item.price.toFixed(2)} x ${item.quantity}`;
            invoiceItemsList.appendChild(li);
        });
    }

    printInvoiceButton.addEventListener('click', () => {
        window.print();
    });

    backToProductsButton.addEventListener('click', () => {
        showSection(productsSection);
        renderProducts();
    });

    // Contact Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission

            // In a real application, you would send this data to a backend server
            // For this example, we'll just display a success message
            const name = contactNameInput.value;
            const email = contactEmailInput.value;
            const subject = contactSubjectInput.value;
            const message = contactMessageInput.value;

            console.log('Contact Form Submitted:', { name, email, subject, message });

            formMessageDiv.style.display = 'block';
            formMessageDiv.style.color = 'green';
            formMessageDiv.textContent = 'Thank you for your message! We will get back to you soon.';

            // Clear the form
            contactNameInput.value = '';
            contactEmailInput.value = '';
            contactSubjectInput.value = '';
            contactMessageInput.value = '';

            // Hide message after a few seconds
            setTimeout(() => {
                formMessageDiv.style.display = 'none';
                formMessageDiv.textContent = '';
            }, 5000);
        });
    }

    // Chatbot Logic
    openChatbotBtn.addEventListener('click', () => {
    chatbotModal.classList.add('show'); // Hiển thị cửa sổ chatbot với hiệu ứng
    chatMessagesDiv.innerHTML = '<div class="chat-message bot">Xin chào! Tôi có thể hỗ trợ gì cho bạn hôm nay?</div>'; // Khởi tạo tin nhắn đầu tiên
});


    closeChatbotBtn.addEventListener('click', () => {
        chatbotModal.classList.remove('show'); // Hide the modal with transition
    });

    // Close the modal if the user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === chatbotModal) {
            chatbotModal.classList.remove('show');
        }
    });

    function addChatMessage(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', sender);
        messageDiv.textContent = message;
        chatMessagesDiv.appendChild(messageDiv);
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight; // Scroll to bottom
    }

    function getBotResponse(message) {
    const lowerCaseMessage = message.toLowerCase();
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi') || lowerCaseMessage.includes('xin chào')) {
        return 'Xin chào! Tôi có thể hỗ trợ gì cho bạn hôm nay?';
    } else if (lowerCaseMessage.includes('sản phẩm') || lowerCaseMessage.includes('products')) {
        return 'Bạn có thể xem các sản phẩm của chúng tôi bằng cách nhấp vào mục "Sản phẩm" trên thanh điều hướng.';
    } else if (lowerCaseMessage.includes('giỏ hàng') || lowerCaseMessage.includes('cart')) {
        return 'Giỏ hàng là nơi bạn có thể xem lại các mặt hàng muốn mua. Nhấp vào "Giỏ hàng" trên thanh điều hướng để xem.';
    } else if (lowerCaseMessage.includes('admin') || lowerCaseMessage.includes('quản trị')) {
        return 'Bảng điều khiển Admin dùng để quản lý sản phẩm, người dùng và xem báo cáo. Bạn cần quyền quản trị để truy cập.';
    } else if (lowerCaseMessage.includes('liên hệ') || lowerCaseMessage.includes('contact')) {
        return 'Bạn có thể liên hệ với chúng tôi qua trang Liên hệ, hoặc gửi email tới support@clothingstore.com.';
    } else if (lowerCaseMessage.includes('cảm ơn') || lowerCaseMessage.includes('thank you') || lowerCaseMessage.includes('thanks')) {
        return 'Không có gì! Bạn còn cần tôi hỗ trợ thêm gì không?';
    } else if (lowerCaseMessage.includes('đơn hàng') || lowerCaseMessage.includes('order')) {
        return 'Để kiểm tra trạng thái đơn hàng, vui lòng đăng nhập và vào mục Lịch sử đơn hàng (nếu đã được triển khai).';
    } else if (lowerCaseMessage.includes('giá') || lowerCaseMessage.includes('price')) {
        return 'Giá sản phẩm được hiển thị ngay trên trang sản phẩm. Bạn cũng có thể xem tổng giá trong giỏ hàng.';
    } else if (lowerCaseMessage.includes('giao hàng') || lowerCaseMessage.includes('shipping')) {
        return 'Chúng tôi có các tùy chọn giao hàng tiêu chuẩn và nhanh. Chi tiết sẽ hiển thị trong quá trình thanh toán.';
    } else if (lowerCaseMessage.includes('trả hàng') || lowerCaseMessage.includes('đổi hàng') || lowerCaseMessage.includes('return')) {
        return 'Chính sách đổi trả cho phép bạn trả hàng trong vòng 30 ngày kể từ ngày mua. Vui lòng vào trang Liên hệ để biết thêm chi tiết.';
    } else {
        return 'Tôi là chatbot đơn giản, chỉ có thể trả lời các câu hỏi cơ bản về cửa hàng. Vui lòng thử lại hoặc liên hệ bộ phận hỗ trợ nếu cần thêm trợ giúp.';
    }
}


    sendChatButton.addEventListener('click', () => {
        const userMessage = chatInput.value.trim();
        if (userMessage) {
            addChatMessage(userMessage, 'user');
            chatInput.value = '';
            setTimeout(() => {
                const botResponse = getBotResponse(userMessage);
                addChatMessage(botResponse, 'bot');
            }, 500);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatButton.click();
        }
    });
});
