const express = require('express');
const router = express.Router();
const { checkout } = require('../controllers/orderController');
const { optional } = require('../middleware/authMiddleware');

router.post('/', optional, checkout);

module.exports = router;
