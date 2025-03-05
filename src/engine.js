const { HealthProbe } = require('./mock');
const { evaluate } = require('./rules');
const { Emitter } = require('./emitter');

class Engine {
  constructor(rules){
    this.rules = rules;
    this.probe = new HealthProbe();
    this.bus = new Emitter();
  }
  tick(){
    const s = this.probe.sample();
    const fires = evaluate(s, this.rules);
    this.bus.emit('sample', s);
    if(fires.length) this.bus.emit('alert', { at: s.ts, ids: fires });
    return { s, fires };
  }
}
module.exports = { Engine };
