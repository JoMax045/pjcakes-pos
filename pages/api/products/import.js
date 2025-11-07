import formidable from 'formidable';
import fs from 'fs';
import Papa from 'papaparse';
import { supabase } from '../../../lib/supabaseClient';

export const config = {
  api: { bodyParser: false }
};

const parseCurrency = (s) => {
  if (!s) return 0;
  return Number(String(s).replace(/[,\s]|MWK/gi, ''));
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const form = new formidable.IncomingForm();
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: String(err) });
    const file = files.file;
    const content = fs.readFileSync(file.filepath, 'utf8');
    const parsed = Papa.parse(content, { header: true, skipEmptyLines: true }).data;
    const results = { created: 0, updated: 0, failed: 0, errors: [] };
    for (const row of parsed) {
      try {
        const name = (row['Name'] || row['name'] || '').trim();
        if (!name) throw new Error('Missing Name');
        const desc = row['Description'] || row['description'] || '';
        const qty = Number(row['Quantity'] || row['quantity'] || 0);
        const price = parseCurrency(row['Selling Price (MWK)'] || row['Selling Price'] || row['Price'] || row['unit_price'] || '');
        // upsert by name
        const { data: existing } = await supabase.from('products').select('id').ilike('name', name).limit(1);
        if (existing && existing.length) {
          await supabase.from('products').update({ description: desc, quantity: qty, unit_price_mwk: price, updated_at: new Date().toISOString() }).eq('id', existing[0].id);
          results.updated++;
        } else {
          await supabase.from('products').insert({ name, description: desc, quantity: qty, unit_price_mwk: price });
          results.created++;
        }
      } catch (e) {
        results.failed++;
        results.errors.push(String(e));
      }
    }
    return res.json(results);
  });
}
