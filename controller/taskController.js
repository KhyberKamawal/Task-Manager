const taskModel = require('../models/taskModel');

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTask = new taskModel({ title, description });
        await newTask.save();
        res.status(201).json({ message: 'Task created successfully', task: newTask });
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error });
    }   
};

// get all tasks
const fetchAllTasks = async (req, res) => {
    try {
        const data = await taskModel.find({}).sort({ createdAt: -1 });
        res.status(200).json({ message: 'Tasks fetched successfully', tasks: data });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks', error });
    }   
};

// update a task
const updateTask = async (req, res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        const updatedTask = await taskModel.findByIdAndUpdate(id, { $set: body }, { new: true });
        res.status(200).json({ message: 'Task updated successfully', task: updatedTask });
    } catch (error) {
        res.status(500).json({ message: 'Error updating task', error });
    }   
};

// delete a task
const deleteTask = async (req, res) => {
    try {
        const id = req.params.id;
        await taskModel.findByIdAndDelete(id);
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error });
    }   
};


module.exports = {
    createTask,
    fetchAllTasks,
    updateTask,
    deleteTask
}
