// Runs the three bundled Code nodes only. Inspect any modified workflow before running it.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const file = readFileSync(__dirname + '/call-review-example.json', 'utf8').replace(/\r\n/g,'\n');
assert.equal(createHash('sha256').update(file).digest('hex'), 'fbded3eb4154d97bac81f5e2bb37e7986a8252177f8c4dd0cbaa25d5b7b75cf9', 'The sample has changed. Inspect the code before running it.');
const flow = JSON.parse(file);
assert.deepEqual(flow.nodes.map(n=>n.type), ['manualTrigger','code','code','code'].map(s=>'n8n-nodes-base.'+s));
assert.equal(flow.active, false);
assert(flow.nodes.every(n=>!n.credentials));
const [sample, group, report] = flow.nodes.slice(1).map(n=>new Function('$input', '"use strict";\n'+n.parameters.jsCode));
const wrapped = items=>({all:()=>items,first:()=>items[0]});
const compute = rows=>report(wrapped(group(wrapped(rows))))[0].json;
const rows = sample();
assert.equal(rows.length,10);
const expected = {
  summary: '3 of 5 new requests booked (60%).', distinctCalls: 8,
  unbooked: ['C245 · No slot available','C247 · Awaiting reply'],
  otherCalls: 2, review: ['C248'], duplicateEventsIgnored: 1, statusChanges: 1
};
for(const row of rows) { Object.freeze(row.json); Object.freeze(row); }
assert.deepEqual(compute(rows),expected);
assert.deepEqual(compute(rows.slice().reverse()),expected);
let state = 12027;
const next = n=>((state=(Math.imul(state,1664525)+1013904223)>>>0)%n);
for(let k=0;k<256;k++) {
  const trial=rows.slice();
  for(let i=trial.length-1;i>0;i--) {
    const j=next(i+1);
    [trial[i],trial[j]]=[trial[j],trial[i]];
  }
  assert.deepEqual(compute(trial),expected);
}
const modify = (row,values)=>({json:{...row.json,...values}});
const r = rows[0];
assert.deepEqual(compute([r,r]),{...expected,summary:'1 of 1 new requests booked (100%).', distinctCalls:1, unbooked:[],otherCalls:0,review:[],statusChanges:0});
assert.deepEqual(compute([]),{...expected,summary:'No confirmed new requests.',distinctCalls:0,unbooked:[],otherCalls:0,review:[],duplicateEventsIgnored:0,statusChanges:0});
assert.equal(compute([modify(r,{result:'constructor'})]).summary,'No confirmed new requests.');
assert.deepEqual(compute([modify(r,{result:'not_clear'})]).review,[r.json.callId]);
assert.throws(()=>compute([r,modify(r,{result:'declined'})]),/different content/);
assert.throws(()=>compute([r,modify(r,{eventId:'ev-91',updatedAt:new Date(r.json.updatedAt).toISOString()})]),/simultaneous/);
assert.throws(()=>compute([modify(r,{eventId:'ev-92',updatedAt:'2027-01-01T00:00:00Z'}),r,modify(r,{eventId:'ev-91'})]),/simultaneous/);
for (const change of [{callId:'bad'},{eventId:'bad'},{updatedAt:'not-a-date'}]) {
  assert.throws(()=>compute([modify(r,change)]),/Check sample/);
}
console.log('Passed. Original, reverse, 256 shuffled inputs, retries, conflicts and review cases.');
