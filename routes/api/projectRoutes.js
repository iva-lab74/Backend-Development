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

//get a single project 
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this project' });

        }
        res.json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//updating, while having ownership
router.put('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this project' });
        }

        project.name = req.body.name || project.name;
        project.description = req.body.description || project.description;
        const updated = await project.save();

        res.json(updated);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//now to delete

router.delete('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this project' });
        }
        await project.deleteOne();
        res.json({ message: 'Project deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



//export
module.exports = router;

