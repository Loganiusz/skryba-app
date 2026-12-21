/* Dyktowanie: próbki z mikrofonu (16 kHz) w porcjach po 0,2 s jako 16-bitowe liczby (src/lib/mic.ts). */
class Mikrofon extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buf = new Int16Array(3200)
    this.n = 0
    this.port.onmessage = () => {
      this.flush()
      this.port.postMessage(null)
    }
  }
  flush() {
    if (!this.n) return
    const out = this.buf.slice(0, this.n)
    this.n = 0
    this.port.postMessage(out, [out.buffer])
  }
  process(inputs) {
    const ch = inputs[0]
    if (!ch || !ch.length) return true
    for (let i = 0; i < ch[0].length; i++) {
      let v = 0
      for (let c = 0; c < ch.length; c++) v += ch[c][i]
      v = Math.max(-1, Math.min(1, v / ch.length))
      this.buf[this.n++] = v * 32767
      if (this.n === this.buf.length) this.flush()
    }
    return true
  }
}
registerProcessor('mikrofon', Mikrofon)
