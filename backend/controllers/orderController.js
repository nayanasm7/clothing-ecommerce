const Order = require('../models/Order');
const Cart = require('../models/Cart');
const nodemailer = require('nodemailer');

async function getTransporter() {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: Number(process.env.EMAIL_PORT) || 587,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });
  } else {
    const testAcc = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: { user: testAcc.user, pass: testAcc.pass }
    });
  }
}

function buildHtml(order) {
  const itemsHtml = order.items.map(i => `<li>${i.quantity} × ${i.name} (Size: ${i.size}) — ₹${i.price}</li>`).join('');
  return `<h2>Order Confirmation</h2>
    <p>Order ID: ${order._id}</p>
    <p>Date: ${new Date(order.orderDate).toLocaleString()}</p>
    <ul>${itemsHtml}</ul>
    <h3>Total: ₹${order.totalPrice}</h3>
    <p>Thank you for shopping!</p>`;
}

exports.checkout = async (req, res) => {
  try {
    const { guestId, customerName, customerEmail } = req.body;
    const filter = req.user ? { user: req.user._id } : { guestId };
    const cart = await Cart.findOne(filter).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart empty' });

    const items = cart.items.map(i => ({
      product: i.product._id,
      name: i.product.name,
      size: i.size,
      quantity: i.quantity,
      price: i.product.price
    }));
    const totalPrice = items.reduce((s, it) => s + it.price * it.quantity, 0);

    const order = await Order.create({
      user: req.user ? req.user._id : undefined,
      customerName: customerName || (req.user ? req.user.name : ''),
      customerEmail: customerEmail || (req.user ? req.user.email : ''),
      items,
      totalPrice
    });

    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL || process.env.EMAIL_USER,
      to: order.customerEmail,
      subject: `Order Confirmation - ${order._id}`,
      html: buildHtml(order)
    });

    // If using Ethereal, include preview URL
    let previewUrl;
    if (nodemailer.getTestMessageUrl) previewUrl = nodemailer.getTestMessageUrl(info);

    // Clear cart
    await Cart.findByIdAndDelete(cart._id);

    res.json({ order, emailPreview: previewUrl });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
};
