const express = require('express')
const router = express.Router()

const {
    getTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    toggleTaskCompleted
} = require('../controllers/tasksController')

const validateTask = require('../middleware/validateTask')
const validateId = require('../middleware/validateId')
const authMiddleware = require('../middleware/authMiddleware')

router.get('/', authMiddleware, getTasks)
router.get('/:id', authMiddleware, validateId, getTaskById)

router.post('/', authMiddleware, validateTask, createTask)

router.put('/:id', authMiddleware, validateId, validateTask, updateTask)

router.patch('/:id/toggle', authMiddleware, validateId, toggleTaskCompleted)

router.delete('/:id', authMiddleware, validateId, deleteTask)

module.exports = router