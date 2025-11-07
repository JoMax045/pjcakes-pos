import { useState } from 'react';
export default function ImportPage() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const upload = async () => {
    if (!file) return alert('Choose CSV file');
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/products/import', { method: 'POST', body: fd });
    const json = await res.json();
    setResult(json);
  };

  return (
    <div className='container'>
      <h2>Import Products (CSV)</h2>
      <p>Expected columns: Name, Description, Quantity, Selling Price (MWK)</p>
      <input type='file' accept='.csv' onChange={e=>setFile(e.target.files?.[0]||null)} />
      <div style={{marginTop:12}}>
        <button className='button' onClick={upload}>Upload</button>
      </div>
      {result && <pre style={{marginTop:12}}>{JSON.stringify(result,null,2)}</pre>}
    </div>
  );
}
