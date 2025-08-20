const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, 'users.json');

// Load users from file
function loadUsers() {
    if (fs.existsSync(USERS_FILE)) {
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    }
    // Initialize with an admin user if file doesn't exist
    const initialUsers = [{ username: 'admin', password: 'adminpassword', role: 'admin' }];
    saveUsers(initialUsers);
    return initialUsers;
}

// Save users to file
function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function registerUser(username, password) {
    let users = loadUsers();

    if (!username || !password) {
        return { success: false, status: 400, message: 'Username and password are required.' };
    }

    if (users.find(user => user.username === username)) {
        return { success: false, status: 409, message: 'Username already exists.' };
    }

    users.push({ username, password, role: 'user' }); // Default role is 'user'
    saveUsers(users);

    return { success: true, status: 201, message: 'Registration successful!' };
}

function loginUser(username, password) {
    const users = loadUsers();

    if (!username || !password) {
        return { success: false, status: 400, message: 'Username and password are required.' };
    }

    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        return { success: true, status: 200, message: 'Login successful!', user: { username: user.username, role: user.role } };
    } else {
        return { success: false, status: 401, message: 'Invalid username or password.' };
    }
}

function getAllUsers() {
    return loadUsers().map(({ username, role }) => ({ username, role })); // Don't send passwords
}

function deleteUser(usernameToDelete) {
    let users = loadUsers();
    const initialLength = users.length;
    users = users.filter(user => user.username !== usernameToDelete);

    if (users.length < initialLength) {
        saveUsers(users);
        return { success: true, status: 200, message: 'User deleted successfully!' };
    } else {
        return { success: false, status: 404, message: 'User not found.' };
    }
}

module.exports = {
    loadUsers,
    saveUsers,
    registerUser,
    loginUser,
    getAllUsers,
    deleteUser
};
