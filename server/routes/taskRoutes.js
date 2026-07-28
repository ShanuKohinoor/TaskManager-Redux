import express from 'express'

import { getTasks,createTask,deleteTask,updateTask } from '../controllers/taskController.js'
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router()

// Get all tasks (only logged-in users can access)
router.get('/',authMiddleware,getTasks)

// Create new task (only logged-in users can create)
router.post('/',authMiddleware,createTask)

// Delete task (only logged-in users can delete)
router.delete('/:id',authMiddleware,deleteTask)

// Update task (only logged-in users can update)
router.put('/:id',authMiddleware,updateTask)

export default router;