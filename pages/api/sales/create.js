import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const payload = req.body;
  try {
    let total = 0;
    for (const it of payload.items) total += Number(it.unit_price_mwk) * Number(it.quantity);
    const { data: sale } = await supabase.from('sales').insert([{
      register_id: payload.register_id || null,
      created_by: payload.created_by || null,
      customer_id: payload.customer_id || null,
      total_mwk: total
    }]).select().single();
    for (const it of payload.items) {
      await supabase.from('sale_items').insert([{
        sale_id: sale.id, product_id: it.product_id, unit_price_mwk: it.unit_price_mwk, quantity: it.quantity, line_total_mwk: Number(it.unit_price_mwk) * Number(it.quantity)
      }]);
      await supabase.from('stock_transactions').insert([{ product_id: it.product_id, change_qty: -Number(it.quantity), reason: 'sale', reference_id: sale.id, created_by: payload.created_by || null }]);
      // call RPC decrement or simple update (race conditions not handled here)
      await supabase.from('products').update({ quantity: supabase.rpc('decrement_product_qty', { pid: it.product_id, delta: Number(it.quantity) }) }).eq('id', it.product_id).catch(()=>{});
    }
    for (const p of payload.payments || []) {
      await supabase.from('payments').insert([{ sale_id: sale.id, amount_mwk: p.amount_mwk, method: p.method, reference: p.reference || null }]);
      if (p.method === 'credit' && payload.customer_id) {
        // increase customer balance (simple)
        await supabase.from('customers').update({ balance_mwk: supabase.raw('balance_mwk + ?', [p.amount_mwk]) }).eq('id', payload.customer_id).catch(()=>{});
      }
    }
    return res.json({ ok: true, sale_id: sale.id });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: String(e) });
  }
}
