const express = require('express');
const router = express.Router();
const User = require('../../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//post
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: 'This User already exists' });
        }
        //creates user
        const user = await User.create({ username, email, password });
        res.status(201).json({ _id: user._id, username: user.username, email: user.email });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//post /login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '7d'
        });
        res.json({
            token,
            user: { _id: user._id, username: user.username, email: user.email }
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});








module.exports = router;