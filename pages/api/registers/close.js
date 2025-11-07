import { supabase } from '../../../lib/supabaseClient';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { register_id, closed_by, closing_float_mwk } = req.body;
  try {
    const { data } = await supabase.from('registers').update({ closed_by, closed_at: new Date().toISOString(), closing_float_mwk }).eq('id', register_id).select().single();
    return res.json({ ok: true, register: data });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
