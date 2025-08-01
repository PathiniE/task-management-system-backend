const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const router = express.Router();

// Validation middleware
const taskValidation = [
  body('title').notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('description').optional().isLength({ max: 500 }),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('category').optional().isLength({ max: 50 }),
  body('dueDate').optional().isISO8601().withMessage('Valid date required'),
  body('userId').isInt().withMessage('Valid user ID required')
];

const updateTaskValidation = [
  body('title').optional().notEmpty().withMessage('Title cannot be empty').isLength({ max: 100 }),
  body('description').optional().isLength({ max: 500 }),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('category').optional().isLength({ max: 50 }),
  body('dueDate').optional().isISO8601().withMessage('Valid date required')
];

// Routes
router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', taskValidation, createTask);
router.put('/:id', updateTaskValidation, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;