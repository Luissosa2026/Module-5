const express = require('express');
const router = express.Router();

//Addition
router.get('/add', (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({result: number1 + number2});
});

//Subtraction
router.get('/subtract', (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({result: number1 - number2});
});

//Multiplication
router.get('/multiply', (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({result: number1 * number2});
});

//Division
router.get('/divide', (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({result: number1 / number2});
});

module.exports = router; 

