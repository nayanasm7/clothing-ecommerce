import React, { useEffect, useState } from 'react';
import API from '../api';
import { useParams, useNavigate } from 'react-router-dom';

export default function ProductDetail(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  useEffect(()=>{ API.get('/products/'+id).then(r=>setProduct(r.data)); }, [id]);

  const add = async () => {
    const guestId = localStorage.getItem('guestId') || Math.random().toString(36).slice(2);
    localStorage.setItem('guestId', guestId);
    await API.post('/cart/add', { guestId, productId: id, size, quantity: qty });
    navigate('/cart');
  };

  if (!product) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <h2>{product.name}</h2>
      <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} style={{ width:300 }} />
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <div>
        <select value={size} onChange={e=>setSize(e.target.value)}>
          <option value="">Choose size</option>
          {product.sizes.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="number" value={qty} min="1" onChange={e=>setQty(Number(e.target.value))} style={{ width:60 }} />
        <button onClick={add} disabled={!size}>Add to Cart</button>
      </div>
    </div>
  );
}
