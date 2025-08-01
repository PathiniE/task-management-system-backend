const express = require('express');
const { body } = require('express-validator');
const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');

const router = express.Router();

// Validation middleware
const userValidation = [
  body('name').notEmpty().withMessage('Name is required').isLength({ max: 50 }),
  body('email').isEmail().withMessage('Valid email is required'),
  body('role').optional().isIn(['user', 'admin']).withMessage('Role must be user or admin')
];

// Routes
router.post('/', userValidation, createUser);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', userValidation, updateUser);
router.delete('/:id', deleteUser);

module.exports = router;