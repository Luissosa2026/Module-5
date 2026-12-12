const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const express = require('express');
const app = express();

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const calculatorRoutes = require('./routes/calculatorRoutes');

app.use(express.static('public'));
app.use('/calculator', calculatorRoutes);

module.exports = app;