const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data
let users = [];
let idCounter = 1;

// 🔹 Custom Middleware
app.use((req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`Request received at ${time} - ${req.method} ${req.url}`);
    next();
});

// 🔹 Helper for JSON response
const sendResponse = (res, message, data = null) => {
    res.json({
        message,
        time: new Date().toLocaleString(),
        data
    });
};

// 🔹 Root Route
app.get('/', (req, res) => {
    sendResponse(res, "Server Running");
});





// GET all users
app.get('/users', (req, res) => {
    sendResponse(res, "All users fetched", users);
});

// POST add user
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return sendResponse(res, "Name and email required");
    }

    const exists = users.find(u => u.email === email);
    if (exists) {
        return sendResponse(res, "Email already exists");
    }

    const newUser = {
        id: idCounter++,
        name,
        email
    };

    users.push(newUser);
    sendResponse(res, "User added", newUser);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return sendResponse(res, "User not found");
    }

    users.splice(index, 1);
    sendResponse(res, "User deleted");
});

// BONUS: GET user by ID
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);
    if (!user) {
        return sendResponse(res, "User not found");
    }

    sendResponse(res, "User found", user);
});




app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return sendResponse(res, "All fields required");
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return sendResponse(res, "Login Success");
    } else {
        return sendResponse(res, "Invalid Credentials");
    }
});


// 🔹 Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});