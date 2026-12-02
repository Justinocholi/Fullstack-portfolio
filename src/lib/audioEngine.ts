import { mediaContent } from '../data/media'

export interface AudioSnapshot {
  currentTrackIndex: number
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  hasInteracted: boolean
  error: string | null
}

export const audioTelemetry = {
  isPlaying: false,
  bass: 0,
  mid: 0,
  high: 0,
  energy: 0
}

type AudioListener = (snap: AudioSnapshot) => void

class StudioAudioEngine {
  private audio: HTMLAudioElement | null = null
  private audioCtx: AudioContext | null = null
  private analyser: AnalyserNode | null = null
  private sourceNode: MediaElementAudioSourceNode | null = null
  private freqBuffer: Uint8Array<ArrayBuffer> | null = null
  private listeners = new Set<AudioListener>()

  private snapshot: AudioSnapshot = {
    currentTrackIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: mediaContent.audioTracks[0]?.duration ?? 0,
    volume: 0.78,
    hasInteracted: false,
    error: null
  }

  private ensureElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null
    if (this.audio) return this.audio

    const el = new Audio()
    el.preload = 'none'
    el.volume = this.snapshot.volume
    el.src = encodeURI(mediaContent.audioTracks[this.snapshot.currentTrackIndex].url)

    el.addEventListener('timeupdate', () => {
      this.snapshot = { ...this.snapshot, currentTime: el.currentTime || 0 }
      this.emit()
    })

    el.addEventListener('loadedmetadata', () => {
      this.snapshot = {
        ...this.snapshot,
        duration: el.duration || this.snapshot.duration,
        error: null
      }
      this.emit()
    })

    el.addEventListener('ended', () => {
      const nextIdx = this.snapshot.currentTrackIndex + 1
      if (nextIdx < mediaContent.audioTracks.length) {
        void this.playTrack(nextIdx)
      } else {
        this.snapshot = { ...this.snapshot, isPlaying: false, currentTime: 0 }
        audioTelemetry.isPlaying = false
        this.emit()
      }
    })

    el.addEventListener('error', () => {
      this.snapshot = {
        ...this.snapshot,
        isPlaying: false,
        error: 'Unable to stream this audio file in the current browser.'
      }
      audioTelemetry.isPlaying = false
      this.emit()
    })

    this.audio = el
    return el
  }

  private ensureAnalyser(el: HTMLAudioElement) {
    if (this.analyser || typeof window === 'undefined') return
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return

    try {
      const ctx = new Ctx()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      analyser.smoothingTimeConstant = 0.8
      const src = ctx.createMediaElementSource(el)
      src.connect(analyser)
      analyser.connect(ctx.destination)

      this.audioCtx = ctx
      this.analyser = analyser
      this.sourceNode = src
      this.freqBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
    } catch {
      // Fallback: audio still plays cleanly via HTMLAudioElement
    }
  }

  getSnapshot(): AudioSnapshot {
    return this.snapshot
  }

  subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener)
    listener(this.snapshot)
    return () => this.listeners.delete(listener)
  }

  private emit() {
    this.listeners.forEach(fn => fn(this.snapshot))
  }

  async playTrack(index: number) {
    const tracks = mediaContent.audioTracks
    if (index < 0 || index >= tracks.length) return
    const el = this.ensureElement()
    if (!el) return

    const switching = index !== this.snapshot.currentTrackIndex
    if (switching) {
      el.pause()
      el.src = encodeURI(tracks[index].url)
      el.currentTime = 0
    }

    this.ensureAnalyser(el)
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume().catch(() => {})
    }

    try {
      await el.play()
      this.snapshot = {
        ...this.snapshot,
        currentTrackIndex: index,
        isPlaying: true,
        hasInteracted: true,
        duration: el.duration || tracks[index].duration,
        error: null
      }
      audioTelemetry.isPlaying = true
      this.emit()
    } catch {
      this.snapshot = {
        ...this.snapshot,
        currentTrackIndex: index,
        isPlaying: false,
        error: 'Audio playback requires user interaction or a supported codec.'
      }
      audioTelemetry.isPlaying = false
      this.emit()
    }
  }

  async togglePlay() {
    const el = this.ensureElement()
    if (!el) return
    if (this.snapshot.isPlaying) {
      el.pause()
      this.snapshot = { ...this.snapshot, isPlaying: false }
      audioTelemetry.isPlaying = false
      this.emit()
      return
    }
    await this.playTrack(this.snapshot.currentTrackIndex)
  }

  pause() {
    if (!this.audio) return
    this.audio.pause()
    this.snapshot = { ...this.snapshot, isPlaying: false }
    audioTelemetry.isPlaying = false
    this.emit()
  }

  seek(time: number) {
    const el = this.ensureElement()
    if (!el) return
    el.currentTime = time
    this.snapshot = { ...this.snapshot, currentTime: time }
    this.emit()
  }

  setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol))
    if (this.audio) {
      this.audio.volume = clamped
    }
    this.snapshot = { ...this.snapshot, volume: clamped }
    this.emit()
  }

  nextTrack() {
    const next = (this.snapshot.currentTrackIndex + 1) % mediaContent.audioTracks.length
    void this.playTrack(next)
  }

  prevTrack() {
    const len = mediaContent.audioTracks.length
    const prev = (this.snapshot.currentTrackIndex - 1 + len) % len
    void this.playTrack(prev)
  }

  sampleSpectrum(targetBins?: Float32Array): void {
    if (!this.analyser || !this.freqBuffer || !this.snapshot.isPlaying) {
      audioTelemetry.bass *= 0.9
      audioTelemetry.mid *= 0.9
      audioTelemetry.high *= 0.9
      audioTelemetry.energy *= 0.9
      if (targetBins) targetBins.fill(0)
      return
    }

    this.analyser.getByteFrequencyData(this.freqBuffer)
    const len = this.freqBuffer.length
    if (!len) return

    let bassSum = 0
    let midSum = 0
    let highSum = 0
    const bEnd = Math.max(1, Math.floor(len * 0.2))
    const mEnd = Math.max(bEnd + 1, Math.floor(len * 0.6))

    for (let i = 0; i < len; i++) {
      const val = this.freqBuffer[i] / 255
      if (i < bEnd) bassSum += val
      else if (i < mEnd) midSum += val
      else highSum += val
    }

    audioTelemetry.bass = bassSum / bEnd
    audioTelemetry.mid = midSum / (mEnd - bEnd)
    audioTelemetry.high = highSum / Math.max(1, len - mEnd)
    audioTelemetry.energy =
      audioTelemetry.bass * 0.5 + audioTelemetry.mid * 0.35 + audioTelemetry.high * 0.15

    if (targetBins) {
      const count = targetBins.length
      for (let i = 0; i < count; i++) {
        const idx = Math.min(len - 1, Math.floor((i / count) * len * 0.85))
        targetBins[i] = this.freqBuffer[idx] / 255
      }
    }
  }

  disposeSource() {
    if (this.sourceNode) {
      try {
        this.sourceNode.disconnect()
      } catch {
        // noop
      }
    }
  }
}

export const studioAudio = new StudioAudioEngine()
