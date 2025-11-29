import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Cart(){
  const [cart, setCart] = useState({ items: [] });

  const fetch = async () => {
    const guestId = localStorage.getItem('guestId');
    const res = await API.get('/cart', { params: { guestId } });
    setCart(res.data);
  };

  useEffect(()=>{ fetch(); }, []);

  const updateQty = async (itemId, qty) => {
    const guestId = localStorage.getItem('guestId');
    await API.put('/cart/update', { guestId, itemId, quantity: qty });
    fetch();
  };

  const remove = async (itemId) => {
    const guestId = localStorage.getItem('guestId');
    await API.delete('/cart/remove', { data: { guestId, itemId } });
    fetch();
  };

  const total = cart.items.reduce((s,i)=>s + i.quantity * i.product.price, 0);

  return (
    <div className="container">
      <h2>Cart</h2>
      {cart.items.length===0 && <p>Cart is empty</p>}
      <ul>
        {cart.items.map(it=>(
          <li key={it._id} style={{ marginBottom:10 }}>
            <b>{it.product.name}</b> (Size: {it.size}) — ₹{it.product.price} ×
            <input type="number" value={it.quantity} min="1" onChange={e=>updateQty(it._id, Number(e.target.value))} style={{ width:60, marginLeft:8 }} />
            <button onClick={()=>remove(it._id)} style={{ marginLeft:8 }}>Remove</button>
          </li>
        ))}
      </ul>
      <h3>Total: ₹{total}</h3>
      <Link to="/checkout"><button disabled={cart.items.length===0}>Proceed to Checkout</button></Link>
    </div>
  );
}
