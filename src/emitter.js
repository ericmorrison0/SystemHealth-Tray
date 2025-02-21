// Very tiny event bus for tray
class Emitter {
  constructor(){ this.map = new Map(); }
  on(evt, cb){ const a = this.map.get(evt)||[]; a.push(cb); this.map.set(evt,a); return ()=>this.off(evt,cb);}
  off(evt, cb){ const a = this.map.get(evt)||[]; this.map.set(evt, a.filter(x=>x!==cb)); }
  emit(evt, payload){ (this.map.get(evt)||[]).forEach(cb=>cb(payload)); }
}
module.exports = { Emitter };
