const { evaluate } = require('../src/rules');

const sample = { cpu: 0.8, mem: 0.3, net: 0.1 };
const rules = [
  { id: 'hot-cpu', metric: 'cpu', op: '>', value: 0.7 },
  { id: 'low-mem', metric: 'mem', op: '<', value: 0.2 }
];

const fires = evaluate(sample, rules);
if (!fires.includes('hot-cpu') || fires.includes('low-mem')) {
  console.error('rules evaluation mismatch', fires);
  process.exit(1);
}
console.log('ok');
