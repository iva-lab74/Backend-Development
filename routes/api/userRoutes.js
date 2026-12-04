const express = require('express');
const router = express.Router();
const User = require('../../models/User');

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

module.exports = router;