import { supabase } from '../../../lib/supabaseClient';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { opened_by, opening_float_mwk } = req.body;
  try {
    const { data } = await supabase.from('registers').insert([{ opened_by, opening_float_mwk }]).select().single();
    return res.json({ ok: true, register: data });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
