// Exercise this repository's bundled Code node with Node.js, outside n8n.
const assert = require('node:assert/strict');
const test = require('node:test');
const workflow = require('./compare-queues.json');

const [trigger, inputs, compare] = workflow.nodes;
const fixture = () => JSON.parse(inputs.parameters.jsonOutput);
const execute = new Function('$input', compare.parameters.jsCode);

function run(edit = () => {}) {
  const json = fixture();
  edit(json);
  const result = execute({all: () => [{json}]});
  assert.equal(result.length, 1);
  return result[0].json;
}

test('only a manual trigger, local data, code and notes are present', () => {
  assert.equal(workflow.active, false);
  assert.deepEqual(workflow.nodes.map(n => n.type.split('.').at(-1)),
    ['manualTrigger', 'set', 'code', 'stickyNote', 'stickyNote', 'stickyNote']);
  for (const [from, to] of [[trigger, inputs], [inputs, compare]]) {
    assert.deepEqual(workflow.connections[from.name].main, [[{node: to.name, type: 'main', index: 0}]]);
  }
});

test('matching totals hide three changes and one identical mistake', () => {
  const result = run();
  assert.equal(result.beforeCount, 5);
  assert.equal(result.afterCount, 5);
  assert.deepEqual(result.changes, ['D42', 'D43', 'D44']);
  assert.deepEqual(result.sharedErrors, ['D45']);
  assert.deepEqual(result.details.map(d => [d.request, d.beforeResult, d.afterResult]), [
    ['D41', 'ok', 'ok'], ['D42', 'ok', 'missing'], ['D43', 'ok', 'duplicate'],
    ['D44', 'ok', 'wrong team'], ['D45', 'after reply', 'after reply'],
  ]);
});

test('one reply status changes the shared error without changing either queue', () => {
  const result = run(d => { d.requests.find(r => r.request === 'D45').replied = false; });
  assert.deepEqual(result.changes, ['D42', 'D43', 'D44']);
  assert.deepEqual(result.sharedErrors, []);
  assert.deepEqual(result.details.at(-1).wanted, ['West']);
});

test('identical export rows, unrelated task IDs and row order do not matter', () => {
  assert.deepEqual(run(d => {
    d.after.tasks.reverse();
    d.after.tasks.push({...d.after.tasks[0]});
    d.before.tasks.forEach(t => { t.id = 'new-' + t.id; });
  }), run());
});

test('two empty complete exports agree but miss four tasks', () => {
  const result = run(d => { d.before.tasks = []; d.after.tasks = []; });
  assert.deepEqual(result.changes, []);
  assert.deepEqual(result.sharedErrors, ['D41', 'D42', 'D43', 'D44']);
});

test('incomplete, inconsistent or unjoinable inputs do not produce a verdict', () => {
  for (const change of [
    d => { d.before.complete = false; }, d => { d.after.complete = 'true'; },
    d => { d.after.snapshot = 'earlier'; }, d => { d.requests[0].replied = 'no'; },
    d => { d.before.tasks[0].request = 'unknown'; }, d => { d.after.tasks[0].team = ''; },
    d => d.requests.push({...d.requests[0]}),
    d => d.after.tasks.push({...d.after.tasks[0], team: 'South'}),
  ]) assert.throws(() => run(change), /request|snapshot|task/i);
});
