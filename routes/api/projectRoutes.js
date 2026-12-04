//only supposed to logged in
const express = require('express');
const router = express.Router();

const protection = require('../../utils/auth');
const Project = require('../../models/Proj');
router.use(protection);

//create post
router.post('/', async (req, res) => {
    try {
        const project = await Project.create({
            name: req.body.name, description: req.body.description, user: req.user._id
        });
        res.status(201).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//get all projects
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find({ user: req.user._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }

});


//export
module.exports = router;

