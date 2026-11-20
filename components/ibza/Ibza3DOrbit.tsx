'use client'

import { useRef, useState, useEffect, Suspense, Component, type ReactNode } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { Float, OrbitControls, Stars, Torus, Sphere } from '@react-three/drei'
import * as THREE from 'three'

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }

  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {}
    }
  }
}

// WebGL Error Boundary to prevent crashes on older GPUs/devices
class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('3D Canvas encountered WebGL error:', error)
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

interface CoreProps {
  mode: 'QUANTUM' | 'PULSE' | 'HYPERDRIVE'
  wireframe: boolean
  speedMultiplier: number
}

function RotatingCore({ mode, wireframe, speedMultiplier }: CoreProps) {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime * speedMultiplier
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.35
      groupRef.current.rotation.x = Math.sin(t * 0.45) * 0.2
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.7
      sphereRef.current.rotation.z = t * 0.25
      const scale = mode === 'PULSE' ? 1.5 + Math.sin(t * 3.5) * 0.12 : mode === 'HYPERDRIVE' ? 1.7 + Math.sin(t * 6) * 0.2 : 1.55
      sphereRef.current.scale.set(scale, scale, scale)
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.5
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.4
    }
  })

  const coreColor = mode === 'HYPERDRIVE' ? '#38bdf8' : mode === 'PULSE' ? '#ec4899' : '#f6b53c'
  const emissiveColor = mode === 'HYPERDRIVE' ? '#0284c7' : mode === 'PULSE' ? '#be185d' : '#7a4b00'

  return (
    <group ref={groupRef}>
      {/* Central Quantum Node */}
      <mesh ref={sphereRef} scale={1.55}>
        <icosahedronGeometry args={[1, mode === 'HYPERDRIVE' ? 5 : 4]} />
        <meshStandardMaterial
          color={coreColor}
          wireframe={wireframe}
          roughness={0.25}
          metalness={0.8}
          emissive={emissiveColor}
          emissiveIntensity={mode === 'HYPERDRIVE' ? 0.8 : 0.45}
        />
      </mesh>

      {/* Orbit Rings with Satellites */}
      <mesh ref={ring1Ref} scale={2.15} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.014, 16, 180]} />
        <meshStandardMaterial color="#ffffff" emissive={coreColor} emissiveIntensity={0.8} transparent opacity={0.7} />
      </mesh>

      <mesh ref={ring2Ref} scale={2.45} rotation={[Math.PI / 2.6, 0.5, 0]}>
        <torusGeometry args={[1.08, 0.01, 12, 180]} />
        <meshStandardMaterial color="#1aa589" emissive="#1aa589" emissiveIntensity={0.75} transparent opacity={0.6} />
      </mesh>

      <mesh scale={2.8} rotation={[Math.PI / 2.15, -0.55, 0.35]}>
        <torusGeometry args={[1.08, 0.008, 12, 180]} />
        <meshStandardMaterial color={coreColor} emissive={coreColor} emissiveIntensity={0.6} transparent opacity={0.45} />
      </mesh>

      {/* Planetary Satellites */}
      <mesh position={[-2.15, 0.6, 0.4]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[1.85, -0.9, 0.8]}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#1aa589" emissive="#1aa589" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.6, 1.8, -0.95]}>
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshStandardMaterial color={coreColor} emissive={coreColor} emissiveIntensity={1} />
      </mesh>
      <mesh position={[-1.2, -1.7, -0.7]}>
        <sphereGeometry args={[0.065, 24, 24]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

function ParticleGalaxy({ count = 36, speedMultiplier }: { count?: number; speedMultiplier: number }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime * speedMultiplier
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.18
      groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2
        const radius = 3.1 + (i % 4) * 0.22
        const y = Math.sin(angle * 3) * 0.65
        const color = i % 4 === 0 ? '#f6b53c' : i % 4 === 1 ? '#ffffff' : i % 4 === 2 ? '#1aa589' : '#38bdf8'
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.028 + (i % 3) * 0.007, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.9}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default function Ibza3DOrbit() {
  const [mode, setMode] = useState<'QUANTUM' | 'PULSE' | 'HYPERDRIVE'>('QUANTUM')
  const [wireframe, setWireframe] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [fps, setFps] = useState(60)

  useEffect(() => {
    // Simulated realistic telemetry fluctuation
    const interval = setInterval(() => {
      setFps(Math.floor(58 + Math.random() * 3))
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  const Fallback2D = (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
      <div className="relative h-36 w-36 animate-pulse rounded-full border-2 border-dashed border-[var(--ibza-amber)] bg-gradient-to-tr from-[var(--ibza-amber)]/20 to-[var(--ibza-teal)]/20 shadow-[0_0_50px_rgba(246,181,60,0.3)]" />
      <p className="ibza-mono mt-4 text-xs font-bold text-white">@iBzA 2D CORE ACTIVE</p>
      <p className="ibza-mono text-[10px] text-[var(--ibza-text-dim)]">Telemetry Node Synced</p>
    </div>
  )

  return (
    <div className="ibza-3d-orbit group relative min-h-[440px] overflow-hidden rounded-[2rem] border border-[var(--ibza-line)] bg-[radial-gradient(circle_at_50%_40%,rgba(246,181,60,0.14),transparent_40%),rgba(10,12,18,0.75)]">
      {/* Background Cyber Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:42px_42px] opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_80%)]" />

      {/* Top HUD Stats Overlay */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2 ibza-mono text-[10px]">
        <span className="flex items-center gap-1.5 rounded-full border border-[var(--ibza-line)] bg-black/60 px-2.5 py-1 text-[var(--ibza-teal)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[var(--ibza-teal)]" />
          {fps} FPS · LIVE
        </span>
        <span className="rounded-full border border-[var(--ibza-line)] bg-black/60 px-2.5 py-1 text-[var(--ibza-text-dim)] backdrop-blur-md">
          NODES: 36
        </span>
      </div>

      {/* Interactive Controls Overlay */}
      <div className="absolute right-4 top-4 z-20 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'QUANTUM' ? 'PULSE' : m === 'PULSE' ? 'HYPERDRIVE' : 'QUANTUM'))}
          className="ibza-mono rounded-lg border border-[var(--ibza-line)] bg-black/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[var(--ibza-amber)] transition hover:border-[var(--ibza-amber)] hover:bg-[var(--ibza-amber)]/10"
        >
          MODE: {mode}
        </button>
        <button
          type="button"
          onClick={() => setWireframe((w) => !w)}
          className={`ibza-mono rounded-lg border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider transition ${
            wireframe
              ? 'border-[var(--ibza-teal)] bg-[var(--ibza-teal)]/20 text-white'
              : 'border-[var(--ibza-line)] bg-black/70 text-[var(--ibza-text-dim)] hover:text-white'
          }`}
        >
          WIRE: {wireframe ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          onClick={() => setSpeed((s) => (s === 1 ? 2 : s === 2 ? 0.5 : 1))}
          className="ibza-mono rounded-lg border border-[var(--ibza-line)] bg-black/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[var(--ibza-text-dim)] transition hover:text-white"
        >
          {speed}X SPD
        </button>
      </div>

      {/* 3D Canvas with Error Boundary */}
      <CanvasErrorBoundary fallback={Fallback2D}>
        <Suspense fallback={Fallback2D}>
          <Canvas camera={{ position: [0, 0, 6.2], fov: 44 }} dpr={[1, 2]}>
            <ambientLight intensity={0.6} />
            <pointLight position={[4, 3, 5]} intensity={2.5} color="#f6b53c" />
            <pointLight position={[-4, -2, 3]} intensity={1.6} color="#1aa589" />
            <pointLight position={[0, 4, -3]} intensity={1.2} color="#38bdf8" />
            <Stars radius={70} depth={35} count={1600} factor={4} saturation={0} fade speed={0.8} />
            <Float speed={1.8 * speed} rotationIntensity={0.35} floatIntensity={0.55}>
              <RotatingCore mode={mode} wireframe={wireframe} speedMultiplier={speed} />
            </Float>
            <ParticleGalaxy count={36} speedMultiplier={speed} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6 * speed} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>

      {/* Bottom Interactive Hint */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 ibza-mono text-[10px] tracking-widest text-[var(--ibza-text-faint)] opacity-60 transition group-hover:opacity-100">
        DRAG TO ROTATE 3D UNIVERSE
      </div>
    </div>
  )
}
