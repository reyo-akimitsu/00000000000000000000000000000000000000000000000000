"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

export default function ParticleSystem() {
  const meshRef = useRef<THREE.Points>(null)

  const particles = useMemo(() => {
    const temp = new Float32Array(100 * 3)
    for (let i = 0; i < 100; i++) {
      temp.set([(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20], i * 3)
    }
    return temp
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#e63946" transparent opacity={0.3} sizeAttenuation />
    </points>
  )
}
