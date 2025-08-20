const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const session = require('express-session');
const userHandler = require('./userHandler');
const productHandler = require('./productHandler');
const orderHandler = require('./orderHandler'); // Add this line

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files (like index.html, style.css, script.js)

// Session middleware
app.use(session({
    secret: 'your_secret_key', // Replace with a strong, unique secret key
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Middleware to check if user is admin (simplified for demonstration)
function authorizeAdmin(req, res, next) {
    // In a real application, this would involve checking a session or JWT token
    // For this example, we're relying on a custom header for simplicity.
    if (req.headers['x-user-role'] === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
}

// Serve index.html at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// User authentication endpoints
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    const result = userHandler.registerUser(username, password);
    res.status(result.status).json({ message: result.message });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const result = userHandler.loginUser(username, password);
    if (result.success) {
        req.session.user = result.user; // Store user in session
        res.status(result.status).json({ message: result.message, user: result.user });
    } else {
        res.status(result.status).json({ message: result.message });
    }
});

app.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ message: 'Could not log out.' });
        }
        res.status(200).json({ message: 'Logged out successfully.' });
    });
});

app.get('/check-session', (req, res) => {
    if (req.session.user) {
        res.status(200).json({ loggedIn: true, user: req.session.user });
    } else {
        res.status(200).json({ loggedIn: false });
    }
});

// Product management endpoints
app.get('/products', (req, res) => {
    res.json(productHandler.getAllProducts());
});

app.post('/products', authorizeAdmin, (req, res) => {
    const { name, price, image } = req.body;
    const result = productHandler.addProduct(name, price, image);
    res.status(result.status).json({ message: result.message, product: result.product });
});

app.put('/products/:id', authorizeAdmin, (req, res) => {
    const productId = parseInt(req.params.id);
    const { name, price, image } = req.body;
    const result = productHandler.updateProduct(productId, name, price, image);
    res.status(result.status).json({ message: result.message, product: result.product });
});

app.delete('/products/:id', authorizeAdmin, (req, res) => {
    const productId = parseInt(req.params.id);
    const result = productHandler.deleteProduct(productId);
    res.status(result.status).json({ message: result.message });
});

// User management endpoints (Admin only)
app.get('/users', authorizeAdmin, (req, res) => {
    res.json(userHandler.getAllUsers());
});

app.delete('/users/:username', authorizeAdmin, (req, res) => {
    const usernameToDelete = req.params.username;
    const result = userHandler.deleteUser(usernameToDelete);
    res.status(result.status).json({ message: result.message });
});

// Order management endpoints
app.post('/orders', (req, res) => {
    const { username, items, total } = req.body;
    const result = orderHandler.addOrder(username, items, total);
    res.status(result.status).json({ message: result.message, order: result.order });
});

app.get('/orders', authorizeAdmin, (req, res) => {
    res.json(orderHandler.getAllOrders());
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
