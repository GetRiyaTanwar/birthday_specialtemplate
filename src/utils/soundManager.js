import { birthdayContent } from "../data/birthdayContent";

class SoundManager {
  constructor() {
    this.isMuted = false;
    this.isMusicPlaying = false;
    this.bgAudio = null;
    this.sfxCache = new Map();
    this.audioCtx = null;
  }

  _getAudioContext() {
    if (typeof window === "undefined") return null;
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  _fallbackTone(key) {
    if (this.isMuted) return;
    const ctx = this._getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playNote = (freq, startOffset, duration, gainVal = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    const patterns = {
      magicOpen: [523, 659, 784, 1046],
      click: [640],
      pop: [440, 720],
      envelopeOpen: [659, 880],
      giftOpen: [587, 740, 880, 1175],
      celebration: [523, 659, 784, 1046],
      confetti: [987, 1318, 1568],
      success: [659, 880, 1046],
      nope: [415, 311],
    };

    const notes = patterns[key] || [587];
    notes.forEach((f, idx) => playNote(f, idx * 0.075, 0.28, 0.06));
  }

  playSfx(key) {
    if (this.isMuted) return;
    const src = birthdayContent.audio[key];
    if (!src) {
      this._fallbackTone(key);
      return;
    }

    try {
      let base = this.sfxCache.get(key);
      if (!base) {
        base = new Audio(src);
        base.preload = "auto";
        this.sfxCache.set(key, base);
      }
      const instance = base.cloneNode();
      instance.volume = key === "click" ? 0.35 : 0.45;
      const p = instance.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => this._fallbackTone(key));
      }
    } catch {
      this._fallbackTone(key);
    }
  }

  startMusic() {
    if (!this.bgAudio) {
      this.bgAudio = new Audio(birthdayContent.audio.bgMusic);
      this.bgAudio.loop = true;
      this.bgAudio.volume = 0.24;
    }
    this.bgAudio.muted = this.isMuted;
    const p = this.bgAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        this.isMusicPlaying = true;
      }).catch(() => {
        this.isMusicPlaying = false;
      });
    } else {
      this.isMusicPlaying = true;
    }
    return true;
  }

  pauseMusic() {
    if (this.bgAudio) {
      this.bgAudio.pause();
    }
    this.isMusicPlaying = false;
  }

  toggleMusic() {
    if (this.isMusicPlaying) {
      this.pauseMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.bgAudio) {
      this.bgAudio.muted = muted;
    }
    return this.isMuted;
  }

  toggleMute() {
    return this.setMuted(!this.isMuted);
  }
}

export const soundManager = new SoundManager();

