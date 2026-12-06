/*
 * The hum of four motors, made with the Web Audio API: two detuned saw waves
 * through a low-pass filter. The pitch and loudness follow the motors' push.
 * A short chime plays for each ring flown through.
 */
export class MotorSound {
  private context: AudioContext
  private gain: GainNode
  private filter: BiquadFilterNode
  private oscillators: OscillatorNode[]
  private muted = false

  constructor() {
    this.context = new AudioContext()
    this.gain = this.context.createGain()
    this.gain.gain.value = 0
    this.filter = this.context.createBiquadFilter()
    this.filter.type = 'lowpass'
    this.filter.frequency.value = 900
    this.filter.connect(this.gain)
    this.gain.connect(this.context.destination)
    this.oscillators = [0, 7, -5].map((detune) => {
      const osc = this.context.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = 90
      osc.detune.value = detune * 10
      osc.connect(this.filter)
      osc.start()
      return osc
    })
  }

  resume() {
    void this.context.resume()
  }

  /** `push` is the motors' share of their full push, 0 to 1. */
  set(push: number) {
    const now = this.context.currentTime
    const level = this.muted ? 0 : Math.min(0.09, push * 0.12)
    this.gain.gain.setTargetAtTime(level, now, 0.05)
    this.filter.frequency.setTargetAtTime(500 + push * 2200, now, 0.05)
    this.oscillators.forEach((osc, i) => osc.frequency.setTargetAtTime((70 + push * 260) * (1 + i * 0.006), now, 0.04))
  }

  mute(muted: boolean) {
    this.muted = muted
    if (muted) this.gain.gain.setTargetAtTime(0, this.context.currentTime, 0.02)
  }

  /** a bright two-note chime */
  ping() {
    if (this.muted) return
    const now = this.context.currentTime
    ;[880, 1320].forEach((f, i) => {
      const osc = this.context.createOscillator()
      const g = this.context.createGain()
      osc.type = 'triangle'
      osc.frequency.value = f
      g.gain.setValueAtTime(0, now + i * 0.09)
      g.gain.linearRampToValueAtTime(0.12, now + i * 0.09 + 0.01)
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35)
      osc.connect(g).connect(this.context.destination)
      osc.start(now + i * 0.09)
      osc.stop(now + i * 0.09 + 0.4)
    })
  }

  close() {
    void this.context.close()
  }
}
