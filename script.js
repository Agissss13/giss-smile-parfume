
// Data Storage
let products = [
    {
        id: 1,
        name: 'Essence Royale',
        description: 'Aroma mewah dengan sentuhan vanilla dan musk',
        price: 450000,
        stock: 25,
        category: 'women',
        icon: '🌸',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3'
    },
    {
        id: 2,
        name: 'Midnight Oud',
        description: 'Parfum oriental dengan aroma kayu oud yang khas',
        price: 550000,
        stock: 15,
        category: 'men',
        icon: '🌙',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?q=80&w=399&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: 3,
        name: 'Fresh Citrus',
        description: 'Kesegaran jeruk dan lemon untuk aktifitas sehari-hari',
        price: 350000,
        stock: 30,
        category: 'unisex',
        icon: '🍊',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1622618991746-fe6004db3a47?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: 4,
        name: 'Rose Garden',
        description: 'Keharuman mawar dengan sentuhan floral yang elegan',
        price: 420000,
        stock: 20,
        category: 'women',
        icon: '🌹',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: 5,
        name: 'Ocean Breeze',
        description: 'Aroma segar laut yang menenangkan',
        price: 380000,
        stock: 18,
        category: 'unisex',
        icon: '🌊',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1599342166997-58552e91d9f5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
        id: 6,
        name: 'Leather & Spice',
        description: 'Kombinasi leather dan rempah untuk pria modern',
        price: 520000,
        stock: 12,
        category: 'men',
        icon: '🔥',
        // Ganti URL di bawah ini dengan URL foto parfum Anda
        image: 'https://images.unsplash.com/photo-1623742310401-d8057c3c43c8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
];

let cart = [];
let orders = [
    {
        id: 'ORD001',
        customer: 'Ahmad Wijaya',
        date: '2024-02-05',
        total: 900000,
        status: 'pending'
    },
    {
        id: 'ORD002',
        customer: 'Siti Nurhaliza',
        date: '2024-02-04',
        total: 770000,
        status: 'processing'
    },
    {
        id: 'ORD003',
        customer: 'Budi Santoso',
        date: '2024-02-03',
        total: 450000,
        status: 'completed'
    }
];

let customers = [
    {
        name: 'Ahmad Wijaya',
        email: 'ahmad@email.com',
        phone: '+62 812-1111-1111',
        orders: 3
    },
    {
        name: 'Siti Nurhaliza',
        email: 'siti@email.com',
        phone: '+62 813-2222-2222',
        orders: 5
    },
    {
        name: 'Budi Santoso',
        email: 'budi@email.com',
        phone: '+62 814-3333-3333',
        orders: 2
    }
];

let currentProductImage = null;
let editingProductId = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    renderAdminOrders();
    renderAdminProducts();
    renderCustomers();
});

// Format Currency
function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

// Image Upload Functions
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match('image.*')) {
        alert('Mohon upload file gambar (JPG, PNG, WEBP)');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file terlalu besar! Maksimal 5MB');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        currentProductImage = e.target.result;
        displayImagePreview(currentProductImage);
    };
    reader.readAsDataURL(file);
}

function displayImagePreview(imageData) {
    const preview = document.getElementById('imagePreview');
    preview.style.backgroundImage = `url(${imageData})`;
    preview.style.backgroundSize = 'cover';
    preview.style.backgroundPosition = 'center';
    preview.innerHTML = '';
    preview.classList.add('has-image');
}

function removeProductImage(event) {
    event.stopPropagation();
    currentProductImage = null;
    const preview = document.getElementById('imagePreview');
    preview.style.backgroundImage = '';
    preview.classList.remove('has-image');
    preview.innerHTML = `
        <div class="image-preview-placeholder">
            <div style="font-size: 3rem;">📷</div>
            <p>Klik untuk upload foto produk</p>
            <small style="color: #999;">Format: JPG, PNG, WEBP (Max 5MB)</small>
        </div>
    `;
    document.getElementById('productImageInput').value = '';
}

function resetImageUpload() {
    currentProductImage = null;
    editingProductId = null;
    const preview = document.getElementById('imagePreview');
    preview.style.backgroundImage = '';
    preview.classList.remove('has-image');
    preview.innerHTML = `
        <div class="image-preview-placeholder">
            <div style="font-size: 3rem;">📷</div>
            <p>Klik untuk upload foto produk</p>
            <small style="color: #999;">Format: JPG, PNG, WEBP (Max 5MB)</small>
        </div>
    `;
    document.getElementById('productImageInput').value = '';
}

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image" style="${product.image ? `background-image: url(${product.image})` : ''}">
                ${!product.image ? `<span class="product-image-icon">${product.icon}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${formatCurrency(product.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-small" onclick="addToCart(${product.id})">
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    renderCart();
    toggleCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        renderCart();
    }
    
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🛒</div>
                <p>Keranjang belanja Anda kosong</p>
            </div>
        `;
        document.getElementById('cartTotal').textContent = formatCurrency(0);
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" style="${item.image ? `background-image: url(${item.image}); background-size: cover; background-position: center;` : ''}">
                ${!item.image ? item.icon : ''}
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="padding: 0 0.5rem;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = formatCurrency(total);
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    sidebar.classList.toggle('active');
    renderCart();
}

// Checkout
function showCheckoutModal() {
    if (cart.length === 0) {
        alert('Keranjang belanja Anda kosong!');
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const orderSummary = document.getElementById('orderSummary');
    const checkoutTotal = document.getElementById('checkoutTotal');

    orderSummary.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatCurrency(item.price * item.quantity)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = formatCurrency(total);

    modal.classList.add('active');
    document.getElementById('checkoutSuccess').style.display = 'none';
    document.getElementById('checkoutForm').style.display = 'block';
}

document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        id: 'ORD' + String(orders.length + 1).padStart(3, '0'),
        customer: formData.get('name'),
        date: new Date().toISOString().split('T')[0],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        items: [...cart],
        shipping: {
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
            postalCode: formData.get('postalCode')
        },
        payment: formData.get('paymentMethod'),
        notes: formData.get('notes')
    };

    orders.push(orderData);
    
    document.getElementById('orderId').textContent = orderData.id;
    document.getElementById('checkoutForm').style.display = 'none';
    document.getElementById('checkoutSuccess').style.display = 'block';
    
    cart = [];
    updateCartCount();
    renderCart();
    renderAdminOrders();
    
    toggleCart();
});

// Modal Functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Section Navigation
function showSection(section) {
    const homeSection = document.getElementById('home');
    const productsSection = document.getElementById('products');
    const aboutSection = document.getElementById('about');
    const contactSection = document.getElementById('contact');
    const adminSection = document.getElementById('adminSection');

    // Hide all sections
    homeSection.style.display = 'none';
    productsSection.style.display = 'none';
    aboutSection.style.display = 'none';
    contactSection.style.display = 'none';
    adminSection.classList.remove('active');

    // Show selected section
    if (section === 'home') {
        homeSection.style.display = 'flex';
        productsSection.style.display = 'block';
    } else if (section === 'products') {
        productsSection.style.display = 'block';
    } else if (section === 'about') {
        aboutSection.style.display = 'block';
    } else if (section === 'contact') {
        contactSection.style.display = 'block';
    } else if (section === 'admin') {
        adminSection.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Admin Functions
function showAdminTab(tabName) {
    const tabs = document.querySelectorAll('.admin-tab');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
}

function renderAdminOrders() {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${formatCurrency(order.total)}</td>
            <td>
                <span class="status-badge status-${order.status}">
                    ${order.status === 'pending' ? 'Menunggu' : order.status === 'processing' ? 'Diproses' : 'Selesai'}
                </span>
            </td>
            <td>
                <button class="action-btn btn-edit" onclick="viewOrderDetail('${order.id}')">Detail</button>
                <button class="action-btn btn-delete" onclick="deleteOrder('${order.id}')">Hapus</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminProducts() {
    const tbody = document.getElementById('adminProductsTableBody');
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>
                ${product.image ? 
                    `<img src="${product.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 5px; vertical-align: middle; margin-right: 10px;">` : 
                    `<span style="font-size: 1.5rem; margin-right: 10px;">${product.icon}</span>`
                }
                ${product.name}
            </td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td>${product.category === 'men' ? 'Pria' : product.category === 'women' ? 'Wanita' : 'Unisex'}</td>
            <td>
                <button class="action-btn btn-edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="action-btn btn-delete" onclick="deleteProduct(${product.id})">Hapus</button>
            </td>
        </tr>
    `).join('');
}

function renderCustomers() {
    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = customers.map(customer => `
        <tr>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.orders}</td>
            <td>
                <button class="action-btn btn-edit" onclick="viewCustomerDetail('${customer.email}')">Detail</button>
            </td>
        </tr>
    `).join('');
}

function showAddProductModal() {
    document.getElementById('productModalTitle').textContent = 'Tambah Produk';
    document.getElementById('productForm').reset();
    resetImageUpload();
    editingProductId = null;
    document.getElementById('productModal').classList.add('active');
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    editingProductId = productId;
    document.getElementById('productModalTitle').textContent = 'Edit Produk';
    const form = document.getElementById('productForm');
    form.elements['name'].value = product.name;
    form.elements['description'].value = product.description;
    form.elements['price'].value = product.price;
    form.elements['stock'].value = product.stock;
    form.elements['category'].value = product.category;
    form.elements['icon'].value = product.icon;
    
    // Display existing image if available
    if (product.image) {
        currentProductImage = product.image;
        displayImagePreview(product.image);
    } else {
        resetImageUpload();
    }
    
    document.getElementById('productModal').classList.add('active');
}

function deleteProduct(productId) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        products = products.filter(p => p.id !== productId);
        renderProducts();
        renderAdminProducts();
    }
}

function deleteOrder(orderId) {
    if (confirm('Apakah Anda yakin ingin menghapus pesanan ini?')) {
        orders = orders.filter(o => o.id !== orderId);
        renderAdminOrders();
    }
}

function viewOrderDetail(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        alert(`Detail Pesanan ${orderId}\n\nPelanggan: ${order.customer}\nTotal: ${formatCurrency(order.total)}\nStatus: ${order.status}`);
    }
}

function viewCustomerDetail(email) {
    const customer = customers.find(c => c.email === email);
    if (customer) {
        alert(`Detail Pelanggan\n\nNama: ${customer.name}\nEmail: ${customer.email}\nTelepon: ${customer.phone}\nTotal Pesanan: ${customer.orders}`);
    }
}

document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    if (editingProductId) {
        // Update existing product
        const productIndex = products.findIndex(p => p.id === editingProductId);
        if (productIndex !== -1) {
            products[productIndex] = {
                ...products[productIndex],
                name: formData.get('name'),
                description: formData.get('description'),
                price: parseInt(formData.get('price')),
                stock: parseInt(formData.get('stock')),
                category: formData.get('category'),
                icon: formData.get('icon') || '🌟',
                image: currentProductImage || products[productIndex].image
            };
        }
    } else {
        // Add new product
        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            name: formData.get('name'),
            description: formData.get('description'),
            price: parseInt(formData.get('price')),
            stock: parseInt(formData.get('stock')),
            category: formData.get('category'),
            icon: formData.get('icon') || '🌟',
            image: currentProductImage
        };
        products.push(newProduct);
    }

    renderProducts();
    renderAdminProducts();
    closeModal('productModal');
    resetImageUpload();
    editingProductId = null;
});

document.getElementById('settingsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Pengaturan berhasil disimpan!');
});

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        date: new Date().toISOString()
    };

    // Simulate sending message
    console.log('Contact Form Submitted:', contactData);
    
    // Show success message
    document.getElementById('contactSuccess').style.display = 'block';
    this.
reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        document.getElementById('contactSuccess').style.display = 'none';
    }, 5000);
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    renderAdminOrders();
    renderAdminProducts();
    renderCustomers();
    updateCartCount();
    
    // Auto-hide success messages
    setTimeout(() => {
        document.querySelectorAll('.success-message').forEach(el => {
            el.style.display = 'none';
        });
    }, 5000);
});
    
