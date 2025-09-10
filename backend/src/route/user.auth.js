const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controller/user.controller');
        
router.post('/signup', [
  body('name').isLength({ min: 2 }).withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be 8+ chars')
    .matches(/\d/).withMessage('Password must contain a number')
    .matches(/[A-Z]/).withMessage('Password should contain an uppercase letter')
], authController.signup);

module.exports = router;
