// Original Web Audio API synthesized retro sounds.
// Sound defaults to OFF (muted) and respects user's localStorage choice.

const STORAGE_KEY = 'mc_portfolio_sound_enabled'

class SoundManager {
  constructor() {
    this.ctx = null
    this.enabled = false
    this.ambientTimer = null
    this.timeMode = 'day'
    if (typeof window !== 'undefined') {
      this.enabled = window.localStorage.getItem(STORAGE_KEY) === 'true'
    }
  }

  isEnabled() {
    return this.enabled
  }

  setTimeMode(mode) {
    this.timeMode = mode
  }

  toggle() {
    this.enabled = !this.enabled
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(this.enabled))
    }
    if (this.enabled) {
      this.playClick()
      this.startAmbient()
    } else {
      this.stopAmbient()
    }
    return this.enabled
  }

  getContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playClick() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(520, now)
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045)
    gain.gain.setValueAtTime(0.045, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.055)
  }

  playFootstep() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    const base = 110 + Math.random() * 35
    osc.frequency.setValueAtTime(base, now)
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.05)
    gain.gain.setValueAtTime(0.035, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.06)
  }

  playSwordWhoosh() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(340, now)
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.09)
    gain.gain.setValueAtTime(0.025, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.1)
  }

  playBark() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    [0, 0.13].forEach((offset, i) => {
      const now = ctx.currentTime + offset
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(i === 0 ? 420 : 480, now)
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.09)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.11)
    })
  }

  playXpPickup() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(660, now)
    osc.frequency.setValueAtTime(880, now + 0.05)
    osc.frequency.setValueAtTime(1180, now + 0.1)
    gain.gain.setValueAtTime(0.05, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.19)
  }

  playAchievement() {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.075
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'square'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.04, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.15)
    })
  }

  startAmbient() {
    if (this.ambientTimer || !this.enabled) return
    this.ambientTimer = setInterval(() => {
      if (!this.enabled || document.hidden) return
      const ctx = this.getContext()
      if (!ctx) return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const dayNotes = [523.25, 659.25, 783.99, 880]
      const nightNotes = [293.66, 349.23, 440, 523.25]
      const pool = this.timeMode === 'night' ? nightNotes : dayNotes
      const freq = pool[Math.floor(Math.random() * pool.length)]
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.015, now + 0.2)
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 1.25)
    }, 3600)
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer)
      this.ambientTimer = null
    }
  }
}

export const soundManager = new SoundManager()
