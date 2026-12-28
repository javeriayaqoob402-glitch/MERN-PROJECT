const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Test API
app.get('/', (req, res) => {
    res.send('Javeria Cloud Portal Backend is Running!');
});

// Login API
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username and password are required!'
        });
    }

    res.json({
        message: 'Login API is working!',
        username: username
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
