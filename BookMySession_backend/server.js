const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware to parse JSON requests
app.use(bodyParser.json());

// In-memory user storage (replace with a database later)
const users = [];

// User registration endpoint
app.post('/register', (req, res) => {
    const { username, email, password } = req.body;

    // Simple validation
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    // Check if the username or email is already taken
    if (users.some(user => user.username === username || user.email === email)) {
        return res.status(409).json({ message: 'Username or email already in use.' });
    }

    // Store the user in-memory (replace with database storage)
    const newUser = { username, email, password };
    users.push(newUser);

    res.status(201).json({ message: 'User registered successfully.', user: newUser });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
