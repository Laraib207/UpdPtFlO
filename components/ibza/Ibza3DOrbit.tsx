'use client'

import { useRef } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { Float, OrbitControls, Stars } from '@react-three/drei'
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

function RotatingCore() {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.28
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.18
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.55
      sphereRef.current.rotation.z = t * 0.18
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={sphereRef} scale={1.55}>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial
          color="#f6b53c"
          roughness={0.28}
          metalness={0.72}
          emissive="#7a4b00"
          emissiveIntensity={0.38}
        />
      </mesh>

      <mesh scale={2.1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.012, 16, 180]} />
        <meshStandardMaterial color="#ffffff" emissive="#f6b53c" emissiveIntensity={0.65} transparent opacity={0.65} />
      </mesh>

      <mesh scale={2.35} rotation={[Math.PI / 2.6, 0.5, 0]}>
        <torusGeometry args={[1.08, 0.008, 12, 180]} />
        <meshStandardMaterial color="#1aa589" emissive="#1aa589" emissiveIntensity={0.7} transparent opacity={0.55} />
      </mesh>

      <mesh scale={2.72} rotation={[Math.PI / 2.15, -0.55, 0.35]}>
        <torusGeometry args={[1.08, 0.006, 12, 180]} />
        <meshStandardMaterial color="#f6b53c" emissive="#f6b53c" emissiveIntensity={0.55} transparent opacity={0.38} />
      </mesh>

      <mesh position={[-2.05, 0.55, 0.35]}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[1.7, -0.85, 0.7]}>
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshStandardMaterial color="#1aa589" emissive="#1aa589" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.55, 1.65, -0.9]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#f6b53c" emissive="#f6b53c" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

function FloatingOrbit() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.18
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: 22 }).map((_, i) => {
        const angle = (i / 22) * Math.PI * 2
        const radius = 3.15 + (i % 3) * 0.16
        const y = Math.sin(angle * 2.4) * 0.55
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.025 + (i % 4) * 0.006, 16, 16]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#f6b53c' : i % 3 === 1 ? '#ffffff' : '#1aa589'}
              emissive={i % 3 === 0 ? '#f6b53c' : i % 3 === 1 ? '#ffffff' : '#1aa589'}
              emissiveIntensity={0.9}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export default function Ibza3DOrbit() {
  return (
    <div className="ibza-3d-orbit relative min-h-[420px] overflow-hidden rounded-[2rem] border border-[var(--ibza-line)] bg-[radial-gradient(circle_at_50%_40%,rgba(246,181,60,0.12),transparent_34%),rgba(255,255,255,0.025)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:42px_42px] opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <Canvas camera={{ position: [0, 0, 6.2], fov: 44 }} dpr={[1, 2]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 3, 5]} intensity={2.2} color="#f6b53c" />
        <pointLight position={[-4, -2, 3]} intensity={1.4} color="#1aa589" />
        <Stars radius={70} depth={35} count={1600} factor={4} saturation={0} fade speed={0.7} />
        <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.55}>
          <RotatingCore />
        </Float>
        <FloatingOrbit />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
      </Canvas>
    </div>
  )
}