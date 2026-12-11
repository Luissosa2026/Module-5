const calculatorController = require('../controllers/calculatorController');
const express = require('express');
const router = express.Router();

// Addition
router.get('/add', (req, res) => {
    calculatorController.addNumbers(req, res);
});

// Subtraction
router.get('/subtract', (req, res) => {
    calculatorController.subtractNumbers(req, res);
});

// Multiplication
router.get('/multiply', (req, res) => {
    calculatorController.multiplyNumbers(req, res);
});

// Division
router.get('/divide', (req, res) => {
    calculatorController.divideNumbers(req, res);
});

module.exports = router;
