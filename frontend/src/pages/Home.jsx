import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [size, setSize] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetch = async () => {
    const params = { page, limit: 12 };
    if (q) params.search = q;
    if (category) params.category = category;
    if (size) params.size = size;
    const res = await API.get('/products', { params });
    setProducts(res.data.products);
    setPages(res.data.pages);
  };

  useEffect(()=>{ fetch(); }, [page]);

  const apply = async (e) => {
    e?.preventDefault();
    setPage(1);
    await fetch();
  };

  return (
    <div className="container">
      <h2>Products</h2>
      <form onSubmit={apply} style={{ marginBottom: 12 }}>
        <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
        <select value={size} onChange={e=>setSize(e.target.value)}>
          <option value="">All Sizes</option>
          <option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
        </select>
        <button>Apply</button>
      </form>

      <div className="grid">
        {products.map(p => (
          <div className="card" key={p._id}>
            <img src={p.image || 'https://via.placeholder.com/300'} alt={p.name} style={{ width:'100%' }} />
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <p>{p.category}</p>
            <Link to={`/product/${p._id}`}>View</Link>
          </div>
        ))}
      </div>

      <div style={{ marginTop:12 }}>
        <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
        <span style={{ margin:'0 8px' }}>Page {page} / {pages}</span>
        <button onClick={()=>setPage(p=>Math.min(pages,p+1))}>Next</button>
      </div>
    </div>
  );
}
