const axios = require('axios');

const getProducts = async (req, res) => {
    try {
        const response = await axios.get('https://fakestoreapi.com/products');

        res.status(200).json(response.data);
    } catch (error) {
        res.status(502).json({error: 'Failed to fetch products'});
    }
};

module.exports = {
    getProducts
};
