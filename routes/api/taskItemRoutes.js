const express = require('express');
const router = express.Router();
const protection = require('../../utils/auth');
const Task = require('../../models/Tasks');
const Project = require('../../models/Proj');

router.use(protection);

//update
router.put('/:taskId', async (req, res) => {

    try {
        const task = await Task.findById(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        const project = await Project.findById(task.project);
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this task' });
        }
        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;
        const updated = await task.save();
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//delete
router.delete('/:taskId', async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        const project = await Project.findById(task.project);
        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to delete this task' });
        }
        await task.deleteOne();
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


module.exports = router;