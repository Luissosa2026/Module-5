const Calculator = require('../libraries/Calculator');
const myCalc = new Calculator();

// Addition
const addNumbers = (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({
        result: myCalc.add(number1, number2)
    });
};

// Subtraction
const subtractNumbers = (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({
        result: myCalc.subtract(number1, number2)
    });
};

// Multiplication
const multiplyNumbers = (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({
        result: myCalc.multiply(number1, number2)
    });
};

// Division
const divideNumbers = (req, res) => {
    let number1 = parseInt(req.query.num1);
    let number2 = parseInt(req.query.num2);

    res.status(200).json({
        result: myCalc.divide(number1, number2)
    });
};

module.exports = {
    addNumbers,
    subtractNumbers,
    multiplyNumbers,
    divideNumbers
};
