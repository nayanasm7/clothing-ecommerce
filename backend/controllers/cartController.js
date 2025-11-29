const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getCart = async (req, res) => {
  try {
    const guestId = req.query.guestId;
    let cart;
    if (req.user) cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    else cart = await Cart.findOne({ guestId }).populate('items.product');
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
};

exports.add = async (req, res) => {
  try {
    const { guestId, productId, size, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    let cart = req.user ? await Cart.findOne({ user: req.user._id }) : await Cart.findOne({ guestId });
    if (!cart) {
      cart = await Cart.create({
        user: req.user ? req.user._id : undefined,
        guestId: req.user ? undefined : guestId,
        items: [{ product: productId, size, quantity }]
      });
    } else {
      const idx = cart.items.findIndex(i => i.product.toString() === productId && i.size === size);
      if (idx > -1) cart.items[idx].quantity += Number(quantity);
      else cart.items.push({ product: productId, size, quantity });
      await cart.save();
    }
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { guestId, itemId, quantity } = req.body;
    const filter = req.user ? { user: req.user._id } : { guestId };
    const cart = await Cart.findOne(filter);
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    if (quantity <= 0) item.remove();
    else item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const { guestId, itemId } = req.body;
    const filter = req.user ? { user: req.user._id } : { guestId };
    const cart = await Cart.findOne(filter);
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    cart.items.id(itemId)?.remove();
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
};
