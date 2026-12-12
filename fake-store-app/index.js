const express = require('express');
const app = express();
const port = 3001;

const productRoutes = require('./routes/productRoutes');


const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
app.use(express.static('public'));
app.use('/products', productRoutes);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});