// Simple rule engine for alerts
function evaluate(sample, rules){
  const fires = [];
  for(const r of rules){
    const v = r.metric === 'cpu' ? sample.cpu : r.metric === 'mem' ? sample.mem : sample.net;
    if(r.op === '>' && v > r.value) fires.push(r.id);
    if(r.op === '<' && v < r.value) fires.push(r.id);
  }
  return fires;
}
module.exports = { evaluate };
