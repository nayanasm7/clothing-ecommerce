const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect, optional } = require('../middleware/authMiddleware');

router.get('/', optional, cartController.getCart);
router.post('/add', optional, cartController.add);
router.put('/update', optional, cartController.update);
router.delete('/remove', optional, cartController.remove);

module.exports = router;
