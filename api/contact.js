import { createHmac, timingSafeEqual } from 'node:crypto';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clean = value => typeof value === 'string' ? value.trim() : '';
const signature = (recordId, secret) => createHmac('sha256', secret).update(recordId).digest('hex');

export default async function handler(req, res) {
  if (!['POST', 'PATCH'].includes(req.method)) {
    res.setHeader('Allow', 'POST, PATCH');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { AIRTABLE_TOKEN: token, AIRTABLE_BASE_ID: baseId, AIRTABLE_LEADS_TABLE: table, CONTACT_SIGNING_SECRET: secret } = process.env;
  if (!token || !baseId || !table || !secret) return res.status(500).json({ error: 'Contact service is not configured' });
  const body = req.body ?? {};
  let payload;
  if (req.method === 'POST') {
    const lead = { name: clean(body.name), email: clean(body.email), whatsapp: clean(body.whatsapp), message: clean(body.message) };
    if (!uuidPattern.test(clean(body.requestId)) || !lead.name || !lead.message || !emailPattern.test(lead.email)) return res.status(400).json({ error: 'Invalid contact details' });
    payload = { performUpsert: { fieldsToMergeOn: ['ID de consulta'] }, records: [{ fields: { 'ID de consulta': body.requestId, Nombre: lead.name, Email: lead.email, Whatsapp: lead.whatsapp, Mensaje: lead.message } }] };
  } else {
    const id = clean(body.recordId), proof = clean(body.proof);
    if (!/^rec[A-Za-z0-9]+$/.test(id) || !/^[a-f0-9]{64}$/.test(proof) || !timingSafeEqual(Buffer.from(proof, 'hex'), Buffer.from(signature(id, secret), 'hex'))) return res.status(403).json({ error: 'Invalid update authorization' });
    const details = ['Alcance', 'Presupuesto aproximado', 'Plazo'].map((label, index) => `${label}: ${clean([body.scope, body.budget, body.timeline][index])}`).join('\n');
    if (details.length > 5000) return res.status(400).json({ error: 'Details too long' });
    payload = { records: [{ id, fields: { 'Detalles': details } }] };
  }
  try {
    const response = await fetch(`https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(table)}`, {
      method: 'PATCH', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    });
    if (!response.ok) return res.status(502).json({ error: 'Could not save lead' });
    const data = await response.json();
    const recordId = data.records?.[0]?.id;
    if (!recordId) return res.status(502).json({ error: 'Invalid upstream response' });
    return res.status(req.method === 'POST' ? 201 : 200).json(req.method === 'POST' ? { ok: true, recordId, proof: signature(recordId, secret) } : { ok: true });
  } catch {
    return res.status(502).json({ error: 'Could not save lead' });
  }
}
