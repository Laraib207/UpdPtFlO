'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { Volume2, VolumeX, RotateCcw, Play, Trophy, Sparkles, ExternalLink } from 'lucide-react'
import { flyBudsUrl } from '../../data/ibza'

interface Props {
  className?: string
  compact?: boolean
}

export default function FlyingBudsGame({ className = '', compact = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  // Game variables stored in refs to avoid re-renders during loop
  const stateRef = useRef({
    birdY: 180,
    velocity: 0,
    gravity: 0.38,
    jump: -6.5,
    pipes: [] as Array<{ x: number; top: number; bottom: number; passed: boolean }>,
    frame: 0,
    score: 0,
    speed: 2.2,
    pipeGap: 135,
    pipeSpacing: 180,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>,
  })

  // Load high score from local storage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ibza_flying_buds_highscore')
      if (saved) {
        setHighScore(parseInt(saved, 10) || 0)
      }
    }
  }, [])

  // Web audio synthesis sound generator
  const playBeep = useCallback((type: 'flap' | 'point' | 'hit') => {
    if (!soundEnabled || typeof window === 'undefined') return
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        audioCtxRef.current = new AudioContextClass()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        ctx.resume()
      }
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      const now = ctx.currentTime
      if (type === 'flap') {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(320, now)
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.08)
        gain.gain.setValueAtTime(0.12, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08)
        osc.start(now)
        osc.stop(now + 0.08)
      } else if (type === 'point') {
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(580, now)
        osc.frequency.setValueAtTime(880, now + 0.06)
        gain.gain.setValueAtTime(0.18, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18)
        osc.start(now)
        osc.stop(now + 0.18)
      } else if (type === 'hit') {
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(150, now)
        osc.frequency.linearRampToValueAtTime(40, now + 0.25)
        gain.gain.setValueAtTime(0.25, now)
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25)
        osc.start(now)
        osc.stop(now + 0.25)
      }
    } catch {
      // Audio playback silently ignored if blocked by autoplay policy
    }
  }, [soundEnabled])

  // Trigger flap action
  const flap = useCallback(() => {
    if (gameState === 'idle') {
      setGameState('playing')
      stateRef.current.birdY = 180
      stateRef.current.velocity = stateRef.current.jump
      stateRef.current.pipes = []
      stateRef.current.score = 0
      setScore(0)
      playBeep('flap')
      return
    }

    if (gameState === 'playing') {
      stateRef.current.velocity = stateRef.current.jump
      playBeep('flap')

      // Add jet particles
      for (let i = 0; i < 4; i++) {
        stateRef.current.particles.push({
          x: 60,
          y: stateRef.current.birdY + 8,
          vx: -2 - Math.random() * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1,
          color: '#f6b53c',
        })
      }
    } else if (gameState === 'gameover') {
      // Reset
      stateRef.current.birdY = 180
      stateRef.current.velocity = stateRef.current.jump
      stateRef.current.pipes = []
      stateRef.current.score = 0
      setScore(0)
      setGameState('playing')
      playBeep('flap')
    }
  }, [gameState, playBeep])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
        flap()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [flap])

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number

    const render = () => {
      const { width, height } = canvas
      const s = stateRef.current

      // Clear Canvas with sleek Cyber Dark background
      ctx.fillStyle = '#06080d'
      ctx.fillRect(0, 0, width, height)

      // Background grid lines (Cyber aesthetics)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)'
      ctx.lineWidth = 1
      const gridOffset = (s.frame * 0.5) % 24
      for (let x = -gridOffset; x < width; x += 24) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }

      // Parallax City Skyline at bottom
      ctx.fillStyle = 'rgba(246, 181, 60, 0.04)'
      for (let i = 0; i < 8; i++) {
        const bx = ((i * 65 - s.frame * 0.4) % (width + 65)) - 30
        const bh = 50 + (i % 4) * 25
        ctx.fillRect(bx, height - bh, 45, bh)
      }

      if (gameState === 'playing') {
        s.frame++
        s.velocity += s.gravity
        s.birdY += s.velocity

        // Floor / Ceiling collisions
        if (s.birdY > height - 25) {
          s.birdY = height - 25
          setGameState('gameover')
          playBeep('hit')
        }
        if (s.birdY < 15) {
          s.birdY = 15
          s.velocity = 0
        }

        // Spawn pipes
        if (s.frame % 85 === 0) {
          const minPipe = 40
          const maxPipe = height - s.pipeGap - minPipe
          const top = Math.floor(Math.random() * (maxPipe - minPipe + 1)) + minPipe
          s.pipes.push({
            x: width + 20,
            top,
            bottom: height - (top + s.pipeGap),
            passed: false,
          })
        }

        // Update pipes
        for (let i = s.pipes.length - 1; i >= 0; i--) {
          const pipe = s.pipes[i]
          pipe.x -= s.speed

          // Check score pass
          if (!pipe.passed && pipe.x < 70) {
            pipe.passed = true
            s.score += 1
            setScore(s.score)
            playBeep('point')
            if (s.score > highScore) {
              setHighScore(s.score)
              if (typeof window !== 'undefined') {
                localStorage.setItem('ibza_flying_buds_highscore', s.score.toString())
              }
            }
          }

          // Check collision
          const birdX = 75
          const birdRadius = 14
          if (
            birdX + birdRadius > pipe.x &&
            birdX - birdRadius < pipe.x + 48
          ) {
            if (
              s.birdY - birdRadius < pipe.top ||
              s.birdY + birdRadius > height - pipe.bottom
            ) {
              setGameState('gameover')
              playBeep('hit')
            }
          }

          // Remove off-screen pipes
          if (pipe.x < -60) {
            s.pipes.splice(i, 1)
          }
        }
      }

      // Draw Pipes (Neon Gold cyber gates)
      s.pipes.forEach((p) => {
        // Top Pipe
        const topGrad = ctx.createLinearGradient(p.x, 0, p.x + 46, 0)
        topGrad.addColorStop(0, '#f6b53c')
        topGrad.addColorStop(1, '#b57b14')
        ctx.fillStyle = topGrad
        ctx.fillRect(p.x, 0, 46, p.top)

        // Pipe rim / cap
        ctx.fillStyle = '#ffcf70'
        ctx.fillRect(p.x - 3, p.top - 12, 52, 12)

        // Bottom Pipe
        const botGrad = ctx.createLinearGradient(p.x, 0, p.x + 46, 0)
        botGrad.addColorStop(0, '#f6b53c')
        botGrad.addColorStop(1, '#b57b14')
        ctx.fillStyle = botGrad
        ctx.fillRect(p.x, height - p.bottom, 46, p.bottom)

        // Bottom rim / cap
        ctx.fillStyle = '#ffcf70'
        ctx.fillRect(p.x - 3, height - p.bottom, 52, 12)

        // Neon Glow effect
        ctx.strokeStyle = 'rgba(246, 181, 60, 0.4)'
        ctx.lineWidth = 1.5
        ctx.strokeRect(p.x, 0, 46, p.top)
        ctx.strokeRect(p.x, height - p.bottom, 46, p.bottom)
      })

      // Draw Particle Trail
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const pt = s.particles[i]
        pt.x += pt.vx
        pt.y += pt.vy
        pt.life -= 0.04
        if (pt.life <= 0) {
          s.particles.splice(i, 1)
          continue
        }
        ctx.fillStyle = `rgba(246, 181, 60, ${pt.life})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 2.5 * pt.life, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw Bird / Flight Drone
      const birdX = 75
      const birdY = s.birdY
      const angle = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (s.velocity * 0.08)))

      ctx.save()
      ctx.translate(birdX, birdY)
      ctx.rotate(angle)

      // Cyber Drone Body (Golden Glow capsule)
      ctx.shadowColor = '#f6b53c'
      ctx.shadowBlur = 12
      ctx.fillStyle = '#f6b53c'
      ctx.beginPath()
      ctx.ellipse(0, 0, 16, 12, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // Core visor / eye
      ctx.fillStyle = '#06080d'
      ctx.beginPath()
      ctx.arc(6, -2, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#00ffe0' // Cyber teal glow
      ctx.beginPath()
      ctx.arc(7, -2, 2.5, 0, Math.PI * 2)
      ctx.fill()

      // Wing (Animated Flap)
      const wingFlap = Math.sin(s.frame * 0.45) * 8
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.ellipse(-6, wingFlap * 0.5, 9, 5, Math.PI / 6, 0, Math.PI * 2)
      ctx.fill()

      // Beak / Thruster nose
      ctx.fillStyle = '#ff8800'
      ctx.beginPath()
      ctx.moveTo(14, -2)
      ctx.lineTo(21, 1)
      ctx.lineTo(14, 4)
      ctx.closePath()
      ctx.fill()

      ctx.restore()

      // Ground border
      ctx.fillStyle = 'rgba(246, 181, 60, 0.2)'
      ctx.fillRect(0, height - 4, width, 4)

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animationFrameId)
  }, [gameState, highScore, playBeep])

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-[var(--ibza-line-strong)] bg-[#07090e] p-4 sm:p-6 ${className}`}>
      {/* Arcade Header Telemetry */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ibza-line)] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ibza-amber)] text-black font-black text-xs">
            🪽
          </div>
          <div>
            <h4 className="ibza-mono text-sm font-bold text-white tracking-wider flex items-center gap-1.5">
              @iBzA FLYING BUDS
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-mono text-emerald-400">
                ARCADE
              </span>
            </h4>
            <p className="ibza-mono text-[9px] text-[var(--ibza-text-dim)] uppercase tracking-wider">
              IN-HOUSE FLIGHT ENGINE · VER. 2.4
            </p>
          </div>
        </div>

        {/* Live Score Counters & Controls */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[var(--ibza-line)] bg-black/60 px-3 py-1 text-center">
            <span className="block text-[8px] ibza-mono uppercase text-[var(--ibza-text-faint)]">SCORE</span>
            <span className="block ibza-mono text-base font-black text-white">{score}</span>
          </div>

          <div className="rounded-xl border border-[var(--ibza-line)] bg-black/60 px-3 py-1 text-center">
            <span className="flex items-center gap-0.5 text-[8px] ibza-mono uppercase text-[var(--ibza-amber)]">
              <Trophy className="h-2.5 w-2.5" /> BEST
            </span>
            <span className="block ibza-mono text-base font-black text-[var(--ibza-amber)]">{highScore}</span>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="rounded-xl border border-[var(--ibza-line)] bg-black/40 p-2 text-white/80 transition hover:text-white"
            title={soundEnabled ? 'Mute Game Audio' : 'Unmute Game Audio'}
            aria-label="Toggle sound"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-red-400" />}
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas Stage */}
      <div
        className="relative mx-auto w-full cursor-pointer select-none overflow-hidden rounded-2xl border border-[var(--ibza-line)] shadow-inner touch-none"
        onClick={flap}
        onTouchStart={(e) => {
          e.preventDefault()
          flap()
        }}
      >
        <canvas
          ref={canvasRef}
          width={compact ? 420 : 640}
          height={compact ? 280 : 360}
          className="w-full h-auto block"
        />

        {/* Idle Overlay */}
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 text-center">
            <div className="h-12 w-12 rounded-2xl bg-[var(--ibza-amber)]/20 border border-[var(--ibza-amber)] flex items-center justify-center text-2xl animate-bounce">
              🪽
            </div>
            <h5 className="ibza-mono mt-3 text-lg font-bold text-white">TAP / CLICK TO FLY</h5>
            <p className="ibza-mono mt-1 max-w-xs text-xs text-[var(--ibza-text-dim)]">
              Dodge neon pylons, collect survival distance and set your studio high record!
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation()
                flap()
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-5 py-2 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105"
            >
              <Play className="h-3.5 w-3.5 fill-black" /> START FLIGHT
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 text-center">
            <span className="ibza-mono text-xs font-bold text-red-400 uppercase tracking-widest">
              MISSION TERMINATED
            </span>
            <h5 className="ibza-mono mt-1 text-2xl font-black text-white">
              FINAL SCORE: <span className="text-[var(--ibza-amber)]">{score}</span>
            </h5>
            {score >= highScore && score > 0 && (
              <p className="ibza-mono mt-1 text-xs text-emerald-400 font-bold flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> NEW HIGH RECORD!
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  flap()
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ibza-amber)] px-5 py-2 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105"
              >
                <RotateCcw className="h-3.5 w-3.5" /> RETRY [SPACE / TAP]
              </button>
            </div>
          </div>
        )}

        {/* In-Game Touch prompt */}
        {gameState === 'playing' && (
          <div className="pointer-events-none absolute bottom-3 left-3 text-[10px] ibza-mono text-white/50 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
            TAP / SPACE TO FLAP
          </div>
        )}
      </div>

      {/* Footer controls & External link */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">
          CONTROL: SPACEBAR · CLICK · MOBILE TOUCH
        </span>
        <a
          href={flyBudsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 ibza-mono text-[11px] font-bold text-[var(--ibza-amber)] transition hover:underline"
        >
          <span>Open Fullscreen Flying Buds Portal</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  )
}
