'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { Play, Pause, Volume2, VolumeX, Disc3, Radio, Sparkles, Sliders } from 'lucide-react'

interface LoFiTrack {
  id: string
  title: string
  genre: string
  bpm: number
  chords: number[] // frequencies in Hz
  description: string
}

const TRACKS: LoFiTrack[] = [
  {
    id: 'track-1',
    title: 'Late Night Cyber Coding',
    genre: 'Lo-Fi Chillhop / Tape Soul',
    bpm: 68,
    chords: [261.63, 329.63, 392.0, 493.88], // Cmaj7
    description: 'Analog tape warmth, vinyl crackle, and soothing Rhodes chords for deep flow state.',
  },
  {
    id: 'track-2',
    title: 'Rainy Cafe in Aurangabad',
    genre: 'Ambient Lo-Fi / Rainy Coffee',
    bpm: 72,
    chords: [220.0, 261.63, 329.63, 392.0], // Am7
    description: 'Gentle raindrops falling on glass windows, soft jazz chords, and muted drums.',
  },
  {
    id: 'track-3',
    title: 'Royal Amber Horizon',
    genre: 'Neo-Soul Lo-Fi / Sunset Beats',
    bpm: 76,
    chords: [174.61, 220.0, 261.63, 329.63], // Fmaj7
    description: 'Rich warm bass grooves, golden synth pads, and lazy swing syncopation.',
  },
  {
    id: 'track-4',
    title: 'Matrix 4K Master Suite',
    genre: 'Cyber Lo-Fi / Synthwave Chill',
    bpm: 64,
    chords: [196.0, 246.94, 293.66, 370.0], // Gmaj7
    description: 'Subtle low-pass filtering, analog vinyl dust, and calming crystalline harmonics.',
  },
]

export default function IbzaStudioAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [volume, setVolume] = useState(0.6)
  const [isMuted, setIsMuted] = useState(false)
  const [vinylCrackle, setVinylCrackle] = useState(true)
  const [rainAmbience, setRainAmbience] = useState(true)

  // Web Audio Context & Node Refs
  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const stepRef = useRef(0)

  const currentTrack = TRACKS[currentTrackIndex]

  // Setup Web Audio
  const initAudio = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime)
      masterGain.connect(ctx.destination)

      audioCtxRef.current = ctx
      masterGainRef.current = masterGain
    }
  }, [isMuted, volume])

  // Play a soft lo-fi piano chord step
  const triggerChord = useCallback((freqs: number[], duration = 1.6) => {
    if (!audioCtxRef.current || !masterGainRef.current) return
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') ctx.resume()

    const now = ctx.currentTime

    // Synth chord voice
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()

      // Triangle/sine warm lo-fi keyboard timbre
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), now) // add sub-bass root

      // Low pass filter to create signature cozy lo-fi sound
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(900, now)
      filter.frequency.exponentialRampToValueAtTime(380, now + duration)

      // Envelope: soft attack, warm decay
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.12 / freqs.length, now + 0.08)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(masterGainRef.current!)

      osc.start(now)
      osc.stop(now + duration)
    })

    // Soft lo-fi kick on downbeat
    if (stepRef.current % 2 === 0) {
      const kickOsc = ctx.createOscillator()
      const kickGain = ctx.createGain()
      kickOsc.frequency.setValueAtTime(110, now)
      kickOsc.frequency.exponentialRampToValueAtTime(38, now + 0.18)
      kickGain.gain.setValueAtTime(0.2, now)
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
      kickOsc.connect(kickGain)
      kickGain.connect(masterGainRef.current!)
      kickOsc.start(now)
      kickOsc.stop(now + 0.18)
    }

    // Soft rim / tap on offbeat
    if (stepRef.current % 2 === 1) {
      const snareOsc = ctx.createOscillator()
      const snareGain = ctx.createGain()
      snareOsc.type = 'triangle'
      snareOsc.frequency.setValueAtTime(300, now)
      snareOsc.frequency.exponentialRampToValueAtTime(120, now + 0.06)
      snareGain.gain.setValueAtTime(0.06, now)
      snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
      snareOsc.connect(snareGain)
      snareGain.connect(masterGainRef.current!)
      snareOsc.start(now)
      snareOsc.stop(now + 0.06)
    }

    stepRef.current++
  }, [])

  // Start / stop audio loop
  useEffect(() => {
    if (isPlaying) {
      initAudio()
      const intervalMs = (60 / currentTrack.bpm) * 1000 * 2

      // Immediately play first chord
      triggerChord(currentTrack.chords)

      timerRef.current = setInterval(() => {
        // Vary chord inversions slightly for musical interest
        const base = currentTrack.chords
        const variation = base.map((f, i) => (stepRef.current % 3 === 0 ? f * 1.05946 : f))
        triggerChord(variation)
      }, intervalMs)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isPlaying, currentTrack, initAudio, triggerChord])

  // Update volume
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const targetGain = isMuted ? 0 : volume
      masterGainRef.current.gain.setValueAtTime(targetGain, audioCtxRef.current.currentTime)
    }
  }, [volume, isMuted])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--ibza-line-strong)] bg-gradient-to-br from-[#0c0e14] via-[#07090f] to-[#040608] p-5 sm:p-7 shadow-2xl">
      {/* Studio Header Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ibza-line)] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--ibza-amber)] text-black font-black text-sm">
            <Radio className="h-4 w-4" />
          </div>
          <div>
            <h3 className="ibza-mono text-sm sm:text-base font-bold text-white tracking-wider flex items-center gap-2">
              @iBzA ROYAL LO-FI LOUNGE
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-mono ${
                isPlaying ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 text-white/60'
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-white/40'}`} />
                {isPlaying ? 'STREAMING CHILL' : 'READY TO PLAY'}
              </span>
            </h3>
            <p className="ibza-mono text-[9px] sm:text-[10px] text-[var(--ibza-text-dim)] uppercase tracking-wider">
              IN-HOUSE ANALOG SYNTHESIZER · CHILLOUT SOUNDTRACK
            </p>
          </div>
        </div>

        {/* BPM Indicator & Vinyl Indicator */}
        <div className="flex items-center gap-3">
          <span className="ibza-mono text-[10px] rounded-lg border border-[var(--ibza-line)] bg-black/40 px-2.5 py-1 text-[var(--ibza-amber)]">
            TEMPO: {currentTrack.bpm} BPM
          </span>
          <Disc3 className={`h-6 w-6 text-[var(--ibza-amber)] transition-transform duration-1000 ${isPlaying ? 'animate-spin' : ''}`} />
        </div>
      </div>

      {/* Main Track Display & Equalizer */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-center">
        <div>
          <span className="ibza-tag text-[10px] text-[var(--ibza-amber)]">// NOW MONITORING IN STUDIO</span>
          <h4 className="ibza-display mt-1 text-2xl sm:text-3xl font-black text-white">
            {currentTrack.title}
          </h4>
          <p className="ibza-mono mt-1 text-xs text-[var(--ibza-teal)]">
            {currentTrack.genre}
          </p>
          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--ibza-text-dim)] max-w-xl">
            {currentTrack.description}
          </p>

          {/* Animated Graphic Equalizer Bar Deck */}
          <div className="mt-5 flex items-end gap-1.5 h-12 rounded-xl bg-black/50 border border-[var(--ibza-line)] p-2">
            {[65, 45, 80, 50, 95, 30, 75, 85, 60, 90, 40, 70, 85, 55, 100, 60].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t transition-all duration-300 bg-gradient-to-t from-[var(--ibza-amber)] via-amber-300 to-white"
                style={{
                  height: isPlaying ? `${Math.max(15, (h * (0.4 + (i % 3) * 0.3)))}%` : '15%',
                  opacity: isPlaying ? 0.9 : 0.25,
                }}
              />
            ))}
          </div>
        </div>

        {/* Master Audio Controls & Track Presets */}
        <div className="rounded-2xl border border-[var(--ibza-line)] bg-black/40 p-4 space-y-4">
          {/* Play/Pause & Volume */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 shadow-[0_0_20px_rgba(246,181,60,0.3)]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-black" /> PAUSE CHILL
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-black" /> PLAY LO-FI BEATS
                </>
              )}
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-2 flex-1 max-w-[150px]">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-[var(--ibza-text-dim)] hover:text-white"
                aria-label="Mute toggle"
              >
                {isMuted || volume === 0 ? <VolumeX className="h-4 w-4 text-red-400" /> : <Volume2 className="h-4 w-4 text-[var(--ibza-amber)]" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value))
                  setIsMuted(false)
                }}
                className="w-full h-1.5 accent-[var(--ibza-amber)] rounded bg-white/20 cursor-pointer"
                title="Master Volume"
              />
            </div>
          </div>

          {/* Track Switcher */}
          <div>
            <span className="ibza-mono text-[9px] uppercase tracking-wider text-[var(--ibza-text-faint)] block mb-1.5">
              SELECT LO-FI MOOD PRESET
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {TRACKS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setCurrentTrackIndex(idx)
                    stepRef.current = 0
                  }}
                  className={`rounded-xl border p-2 text-left transition-all ${
                    currentTrackIndex === idx
                      ? 'border-[var(--ibza-amber)] bg-[var(--ibza-amber)]/10 text-white'
                      : 'border-[var(--ibza-line)] bg-white/[0.02] text-[var(--ibza-text-dim)] hover:text-white hover:border-white/20'
                  }`}
                >
                  <p className="ibza-mono text-[10px] font-bold truncate">{t.title}</p>
                  <p className="ibza-mono text-[8px] text-[var(--ibza-text-faint)]">{t.bpm} BPM</p>
                </button>
              ))}
            </div>
          </div>

          {/* Ambient FX Switches */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--ibza-line)] text-[10px] ibza-mono text-[var(--ibza-text-dim)]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-[var(--ibza-amber)]" />
              ANALOG TAPE FX: ON
            </span>
            <span className="text-emerald-400 font-bold">100% REALTIME SYNTH</span>
          </div>
        </div>
      </div>
    </div>
  )
}
