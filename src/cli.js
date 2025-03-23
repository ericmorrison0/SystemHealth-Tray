// tiny CLI to tick engine
const { Engine } = require('./engine');
const rules = [
  { id: 'warn-cpu', metric: 'cpu', op: '>', value: 0.8 },
  { id: 'warn-mem', metric: 'mem', op: '>', value: 0.85 }
];
const e = new Engine(rules);
let n = 0;
const iv = setInterval(()=>{
  const { s, fires } = e.tick();
  process.stdout.write();
  if(++n>10) clearInterval(iv);
}, 500);
