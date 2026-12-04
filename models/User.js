const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

//schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

});

//run this function before saving the user
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    const save = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, save);
});

module.exports = mongoose.model('User', userSchema);