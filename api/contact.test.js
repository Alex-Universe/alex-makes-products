import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import handler from './contact.js';
const keys = ['AIRTABLE_TOKEN', 'AIRTABLE_BASE_ID', 'AIRTABLE_LEADS_TABLE', 'CONTACT_SIGNING_SECRET'];
const original = Object.fromEntries(keys.map(k => [k, process.env[k]]));
const originalFetch = globalThis.fetch;
const requestId = '6e17ce59-9db6-4848-9c17-89a384914f50';
const lead = { requestId, name: ' Alex ', email: 'alex@example.com', whatsapp: '', message: ' Necesito ayuda ' };
const makeResponse = () => ({ headers: {}, setHeader(k,v){this.headers[k]=v}, status(code){this.code=code;return this}, json(body){this.body=body;return this} });
beforeEach(() => { Object.assign(process.env, { AIRTABLE_TOKEN:'test', AIRTABLE_BASE_ID:'appTest', AIRTABLE_LEADS_TABLE:'leads', CONTACT_SIGNING_SECRET:'test-secret' }); });
afterEach(() => { globalThis.fetch=originalFetch; for (const key of keys) original[key]===undefined ? delete process.env[key] : process.env[key]=original[key]; });
test('creates a lead with a stable idempotency key and returns update authorization', async () => {
  let sent; globalThis.fetch=async (url, options) => { sent=options; return { ok:true, json:async()=>({records:[{id:'recTest'}]}) }; };
  const res=makeResponse(); await handler({method:'POST',body:lead},res);
  assert.equal(res.code,201); assert.equal(res.body.recordId,'recTest'); assert.match(res.body.proof,/^[a-f0-9]{64}$/);
  const payload=JSON.parse(sent.body); assert.deepEqual(payload.performUpsert.fieldsToMergeOn,['ID de consulta']); assert.equal(payload.records[0].fields['ID de consulta'],requestId); assert.equal(payload.records[0].fields.Whatsapp,'');
});
test('updates only the existing record after verifying authorization', async () => {
  let sent; globalThis.fetch=async (url, options) => { sent=JSON.parse(options.body); return {ok:true,json:async()=>({records:[{id:'recTest'}]})}; };
  const created=makeResponse(); await handler({method:'POST',body:lead},created);
  const updated=makeResponse(); await handler({method:'PATCH',body:{recordId:created.body.recordId,proof:created.body.proof,scope:'Conectar planillas',budget:'',timeline:'Un mes'}},updated);
  assert.equal(updated.code,200); assert.equal(sent.records[0].id,'recTest'); assert.match(sent.records[0].fields.Detalles,/Conectar planillas/); assert.equal(sent.performUpsert,undefined);
});
test('rejects forged updates and invalid leads without contacting Airtable', async () => {
  let count=0;globalThis.fetch=async()=>{count++};
  const bad=makeResponse();await handler({method:'PATCH',body:{recordId:'recOther',proof:'0'.repeat(64)}},bad);assert.equal(bad.code,403);
  const invalid=makeResponse();await handler({method:'POST',body:{...lead,email:'bad'}},invalid);assert.equal(invalid.code,400);assert.equal(count,0);
});
test('reports upstream failure without confirming a lead', async () => {
  globalThis.fetch=async()=>({ok:false});const res=makeResponse();await handler({method:'POST',body:lead},res);assert.equal(res.code,502);
});
test('rejects unsupported methods', async () => { const res=makeResponse();await handler({method:'GET'},res);assert.equal(res.code,405); });
