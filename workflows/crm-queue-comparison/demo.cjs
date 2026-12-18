// Run the included workflow's local comparison with a stand-in for the n8n input.
const assert = require('node:assert/strict');
const workflow = require('./compare-queues.json');
const [, source, compare] = workflow.nodes;
const execute = new Function('$input', compare.parameters.jsCode);
const snapshot = JSON.parse(source.parameters.jsonOutput);

function run() {
  return execute({all: () => [{json: snapshot}]})[0].json;
}

function show(label, result) {
  const list = ids => ids.join(', ') || 'none';
  console.log(label);
  console.log('Tasks before and after:', result.beforeCount, result.afterCount);
  console.log('Changed requests:', list(result.changes));
  console.log('Identical mistakes:', list(result.sharedErrors));
}

const original = run();
show('Original snapshot', original);
assert.deepEqual(original.sharedErrors, ['D45']);
snapshot.requests.find(row => row.request === 'D45').replied = false;
const revised = run();
show('Only D45 reply status changed', revised);
assert.deepEqual(revised.changes, original.changes);
assert.deepEqual(revised.sharedErrors, []);
snapshot.after.complete = false;
assert.throws(run, /Both exports must be complete/);
console.log('Incomplete export: comparison stopped');
