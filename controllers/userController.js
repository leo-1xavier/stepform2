const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

// Create user (form submission)
exports.createUser = async (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

        const user = new User({
            ...req.body,
            password: hashedPassword,
            image: req.file ? req.file.filename : null,
        });

        await user.save();

        res.status(201).json({
            message: "Form submitted successfully!",
            user,
        });
    } catch (err) {
        console.error("Error creating user:", err);
        res.status(500).json({
            message: "Error saving form data",
            error: err.message,
        });
    }
};


// Read all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Read one
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).send('User Not Found');
        res.json(user);
    } catch {
        res.status(400).send('Invalid ID');
    }
};

// Update user
exports.updateUser = async (req, res) => {
    try {
        const updatedData = { ...req.body };

        if (req.body.password) {
            updatedData.password = await bcrypt.hash(req.body.password, 10);
        }

        if (req.file) {
            updatedData.image = req.file.filename;
        }

        await User.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        res.send('User Updated');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.send('User Deleted');
    } catch (err) {
        res.status(500).send(err.message);
    }
};
