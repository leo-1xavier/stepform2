const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const SECRET_KEY = 'mysecretkey'; // in real apps, use .env

// Register user
exports.register = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).send('Email already registered');

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user
        const user = new User({ name, email, password: hashedPassword, age });
        await user.save();

        res.send('User Registered Successfully');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Login user
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).send('User not found');

        // Compare passwords
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).send('Invalid password');

        // Generate token
        const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '1h' });

        res.json({ message: 'Login successful', token });
    } catch (err) {
        res.status(500).send(err.message);
    }
};
