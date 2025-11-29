const express = require('express');
const router = express.Router();
const { list, getById } = require('../controllers/productController');

router.get('/', list);
router.get('/:id', getById);

module.exports = router;
