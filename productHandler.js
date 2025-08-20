const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, 'products.json');

// Load products from file
function loadProducts() {
    if (fs.existsSync(PRODUCTS_FILE)) {
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        return JSON.parse(data);
    }
    const initialProducts = [
        { id: 1, name: 'T-Shirt', price: 25.00, image: 'https://via.placeholder.com/200x200?text=T-Shirt' },
        { id: 2, name: 'Jeans', price: 50.00, image: 'https://via.placeholder.com/200x200?text=Jeans' },
        { id: 3, name: 'Jacket', price: 75.00, image: 'https://via.placeholder.com/200x200?text=Jacket' },
        { id: 4, name: 'Sneakers', price: 60.00, image: 'https://via.placeholder.com/200x200?text=Sneakers' },
    ];
    saveProducts(initialProducts);
    return initialProducts;
}

// Save products to file
function saveProducts(products) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
}

function getAllProducts() {
    return loadProducts();
}

function addProduct(name, price, image) {
    let products = loadProducts();
    const newProduct = { id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1, name, price, image };
    products.push(newProduct);
    saveProducts(products);
    return { success: true, status: 201, message: 'Product added successfully!', product: newProduct };
}

function updateProduct(productId, name, price, image) {
    let products = loadProducts();
    const index = products.findIndex(p => p.id === productId);

    if (index > -1) {
        products[index] = { ...products[index], name, price, image };
        saveProducts(products);
        return { success: true, status: 200, message: 'Product updated successfully!', product: products[index] };
    } else {
        return { success: false, status: 404, message: 'Product not found.' };
    }
}

function deleteProduct(productId) {
    let products = loadProducts();
    const initialLength = products.length;
    products = products.filter(p => p.id !== productId);

    if (products.length < initialLength) {
        saveProducts(products);
        return { success: true, status: 200, message: 'Product deleted successfully!' };
    } else {
        return { success: false, status: 404, message: 'Product not found.' };
    }
}

module.exports = {
    loadProducts,
    saveProducts,
    getAllProducts,
    addProduct,
    updateProduct,
    deleteProduct
};
