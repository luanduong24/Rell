const fs = require('fs');
const path = require('path');

const ORDERS_FILE = path.join(__dirname, 'orders.json');

function loadOrders() {
    try {
        if (fs.existsSync(ORDERS_FILE)) {
            const data = fs.readFileSync(ORDERS_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error loading orders:', error);
        // If the file is corrupted or unreadable, return an empty array to prevent server crash
        return [];
    }
    return [];
}

function saveOrders(orders) {
    try {
        fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf8');
    } catch (error) {
        console.error('Error saving orders:', error);
        // In a real application, you might want to alert an admin or log this more severely
    }
}

function addOrder(username, items, total) {
    let orders = loadOrders();
    const newOrder = {
        id: orders.length > 0 ? Math.max(...orders.map(order => order.id)) + 1 : 1,
        username,
        items,
        total,
        date: new Date().toISOString()
    };
    orders.push(newOrder);
    saveOrders(orders);
    return { success: true, status: 201, message: 'Order placed successfully!', order: newOrder };
}

function getAllOrders() {
    return loadOrders();
}

module.exports = {
    loadOrders,
    saveOrders,
    addOrder,
    getAllOrders
};
