import { useState } from 'react';
import Head from 'next/head';

export default function POS() {
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);

  // very simple client-side product lookup placeholder — replace with API call
  const addDummyItem = () => {
    const id = Math.random().toString(36).slice(2,9);
    const item = { id, name: 'Sample Cake', unit_price_mwk: 5000, quantity: 1 };
    setCart([...cart, item]);
  };

  const total = cart.reduce((s,i)=> s + (Number(i.unit_price_mwk)||0)*Number(i.quantity||1),0);

  return (
    <div className='container'>
      <Head><title>P&J Cakes POS</title></Head>
      <div className='header'>
        <div><h2>P&J Cakes — POS</h2><div style={{fontSize:12}}>Domain: pjcakes.site</div></div>
        <div>
          <button className='button' onClick={()=>alert('Open register flow not implemented in UI yet')}>Open Register</button>
          <button className='button' style={{marginLeft:8}} onClick={()=>alert('Close register flow not implemented in UI yet')}>Close Register</button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:16}}>
        <div className='card'>
          <div style={{display:'flex', gap:8, marginBottom:12}}>
            <input className='input' value={query} onChange={e=>setQuery(e.target.value)} placeholder='Search product by name' />
            <button className='button' onClick={addDummyItem}>Add</button>
          </div>
          <table className='table'>
            <thead><tr><th>Item</th><th>Qty</th><th>Price (MWK)</th><th>Total</th></tr></thead>
            <tbody>
              {cart.map(it=> (
                <tr key={it.id}>
                  <td>{it.name}</td>
                  <td>{it.quantity}</td>
                  <td>{Number(it.unit_price_mwk).toLocaleString()}</td>
                  <td>{(Number(it.unit_price_mwk)*Number(it.quantity)).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='card'>
          <h3>Cart Summary</h3>
          <div style={{marginBottom:12}}>Total: <strong>{Number(total).toLocaleString()} MWK</strong></div>
          <div style={{display:'flex', gap:8, marginBottom:8}}>
            <button className='button' onClick={()=>alert('Payment modal not implemented')}>Pay</button>
            <button className='button' onClick={()=>setCart([])}>Clear</button>
          </div>

          <h4 style={{marginTop:16}}>Quick actions</h4>
          <div style={{display:'flex', flexDirection:'column', gap:8}}>
            <a className='button' href='/products/import'>Import Products (CSV)</a>
            <a className='button' href='/registers'>Register</a>
            <a className='button' href='/analytics'>Analytics</a>
          </div>
        </div>
      </div>
    </div>
  );
}
