// Mock entry while designing APIs
class HealthProbe {
  constructor() { this.history = []; }
  sample() {
    const cpu = Math.random();
    const mem = Math.random();
    const net = Math.random();
    const ts = new Date().toISOString();
    const s = { ts, cpu, mem, net };
    this.history.push(s);
    return s;
  }
}
module.exports = { HealthProbe };
