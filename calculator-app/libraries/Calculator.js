
const Logger = require('./Logger');
const logger = new Logger();

class Calculator {
    constructor() {
    this.id = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
    }
    #log(value) {
        logger.log(`[Calculator :${this.id}]:${value}`);
    }

    add(num1, num2) {
        const value = num1 + num2;
        this.#log(value);
        return value;
    }

    subtract(num1, num2) {
        const value = num1 - num2;
        this.#log(value);
        return value;
    }

    multiply(num1, num2) {
        const value = num1 * num2;
        this.#log(value);
        return value;
    }

    divide(num1, num2) {
        const value = num1 / num2;
        this.#log(value);
        return value;
    }
}

module.exports = Calculator;
