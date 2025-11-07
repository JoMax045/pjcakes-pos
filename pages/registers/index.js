import { useState } from 'react';
export default function Registers() {
  const [openFloat, setOpenFloat] = useState('0');
  const open = async () => alert('Call API to open register with float ' + openFloat);

  return (
    <div className='container'>
      <h2>Registers (open / close)</h2>
      <div className='card'>
        <label>Opening float (MWK)</label><br/>
        <input className='input' value={openFloat} onChange={e=>setOpenFloat(e.target.value)} />
        <div style={{marginTop:8}}><button className='button' onClick={open}>Open Register</button></div>
      </div>
    </div>
  );
}
