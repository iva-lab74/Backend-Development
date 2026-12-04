const express = require('express');
const router = express.Router();
const protection = require('../../utils/auth');
const Project = require('../../models/Proj');
const Task = require('../../models/Tasks');

router.use(protection);

//create a task POST
router.post('/:projectId/tasks', async (req, res) => {
    try {
        const project = await Project.findById(req.params.projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to add tasks to this project' });
        }
        const task = await Task.create({
            title: req.body.title, description: req.body.description, status: req.body.status, project: project._id
        });
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//list
router.get('/:projectId/tasks', async (req, res) => {
    try {
        const project = await Project.findById(req.params.projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view tasks for this project' });
        }
        const tasks = await Task.find({ project: project._id });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});




module.exports = router;