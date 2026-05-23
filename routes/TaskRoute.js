const router = require('express').Router();
const {createTask,fetchAllTasks,updateTask,deleteTask} = require('../controller/taskController'); 

//create task
router.post('/',createTask);

//fetch all tasks
router.get('/',fetchAllTasks);

//to update the task
router.put('/:id',updateTask);

//to delete the task
router.delete('/:id',deleteTask);

module.exports = router;