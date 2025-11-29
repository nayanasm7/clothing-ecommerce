import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const place = async (e) => {
    e.preventDefault();
    const guestId = localStorage.getItem('guestId');
    const res = await API.post('/orders', { guestId, customerName: name, customerEmail: email });
    alert('Order placed! Order ID: ' + res.data.order._id + '\nEmail preview: ' + (res.data.emailPreview || 'N/A'));
    localStorage.removeItem('guestId');
    navigate('/');
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <form onSubmit={place}>
        <input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}
