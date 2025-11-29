require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const products = [
  { name: 'Classic White T-Shirt', description: '100% cotton classic tee', price: 499, image: 'https://picsum.photos/seed/t1/400/400', category: 'Men', sizes: ['S','M','L','XL'] },
  { name: 'Blue Denim Jacket', description: 'Stylish denim jacket', price: 2499, image: 'https://picsum.photos/seed/t2/400/400', category: 'Men', sizes: ['M','L','XL'] },
  { name: 'Black Hoodie', description: 'Cozy hoodie', price: 1299, image: 'https://picsum.photos/seed/t3/400/400', category: 'Men', sizes: ['S','M','L','XL'] },
  { name: 'Slim Fit Jeans', description: 'Comfort stretch jeans', price: 1999, image: 'https://picsum.photos/seed/t4/400/400', category: 'Men', sizes: ['M','L','XL'] },
  { name: 'Floral Dress', description: 'Summer floral dress', price: 1799, image: 'https://picsum.photos/seed/t5/400/400', category: 'Women', sizes: ['S','M','L'] },
  { name: 'Red Midi Skirt', description: 'Elegant midi skirt', price: 1299, image: 'https://picsum.photos/seed/t6/400/400', category: 'Women', sizes: ['S','M','L'] },
  { name: 'Women Leather Jacket', description: 'Faux leather jacket', price: 3499, image: 'https://picsum.photos/seed/t7/400/400', category: 'Women', sizes: ['M','L'] },
  { name: 'Striped Shirt', description: 'Casual striped shirt', price: 699, image: 'https://picsum.photos/seed/t8/400/400', category: 'Women', sizes: ['S','M','L','XL'] },
  { name: 'Kids Graphic Tee', description: 'Fun graphic tee', price: 399, image: 'https://picsum.photos/seed/t9/400/400', category: 'Kids', sizes: ['S','M'] },
  { name: 'Kids Joggers', description: 'Comfort joggers', price: 599, image: 'https://picsum.photos/seed/t10/400/400', category: 'Kids', sizes: ['S','M','L'] },
  { name: 'Sports Cap', description: 'Adjustable cap', price: 299, image: 'https://picsum.photos/seed/t11/400/400', category: 'Men', sizes: ['One Size'] },
  { name: 'Athletic Shorts', description: 'Breathable shorts', price: 799, image: 'https://picsum.photos/seed/t12/400/400', category: 'Men', sizes: ['M','L','XL'] },
  { name: 'Formal Shirt', description: 'Office wear', price: 899, image: 'https://picsum.photos/seed/t13/400/400', category: 'Men', sizes: ['M','L','XL'] },
  { name: 'Maxi Dress', description: 'Evening maxi', price: 2499, image: 'https://picsum.photos/seed/t14/400/400', category: 'Women', sizes: ['S','M','L'] },
  { name: 'Puffer Jacket', description: 'Warm winter jacket', price: 3999, image: 'https://picsum.photos/seed/t15/400/400', category: 'Women', sizes: ['M','L','XL'] },
  { name: 'Cargo Pants', description: 'Utility pants', price: 1599, image: 'https://picsum.photos/seed/t16/400/400', category: 'Men', sizes: ['M','L','XL'] },
  { name: 'Bomber Jacket Kids', description: 'Cool bomber', price: 1299, image: 'https://picsum.photos/seed/t17/400/400', category: 'Kids', sizes: ['S','M'] },
  { name: 'Pleated Skirt', description: 'Casual skirt', price: 999, image: 'https://picsum.photos/seed/t18/400/400', category: 'Women', sizes: ['S','M','L'] },
  { name: 'Basic Tank Top', description: 'Layering piece', price: 349, image: 'https://picsum.photos/seed/t19/400/400', category: 'Women', sizes: ['S','M','L','XL'] },
  { name: 'Jogger Set', description: 'Matching set', price: 1899, image: 'https://picsum.photos/seed/t20/400/400', category: 'Men', sizes: ['M','L','XL'] }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clothing_ecom');
  console.log('Connected for seeding');
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Seeded products:', products.length);
  mongoose.disconnect();
}

seed().catch(err => console.error(err));
