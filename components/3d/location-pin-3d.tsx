"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Cylinder, Sphere } from "@react-three/drei"
import type * as THREE from "three"

export default function LocationPin3D() {
  const groupRef = useRef<THREE.Group>(null)
  const pinRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }

    if (pinRef.current) {
      pinRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  return (
    <group ref={groupRef} scale={1.5}>
      {/* Pin Base */}
      <Cylinder args={[0.3, 0.3, 0.1]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color="#666666" />
      </Cylinder>

      {/* Pin Shaft */}
      <Cylinder args={[0.05, 0.05, 2]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color="#333333" />
      </Cylinder>

      {/* Pin Head */}
      <group ref={pinRef} position={[0, 0.5, 0]}>
        <Sphere args={[0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#e63946" />
        </Sphere>

        {/* Inner Glow */}
        <Sphere args={[0.3]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffffff" transparent opacity={0.8} />
        </Sphere>

        {/* Location Icon */}
        <Cylinder args={[0.15, 0.15, 0.05]} position={[0, 0, 0.35]}>
          <meshStandardMaterial color="#ffffff" />
        </Cylinder>
      </group>

      {/* Pulsing Rings */}
      <group position={[0, -1.4, 0]}>
        <Cylinder args={[1, 1, 0.02]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#e63946" transparent opacity={0.3} />
        </Cylinder>
        <Cylinder args={[1.5, 1.5, 0.02]} position={[0, -0.05, 0]}>
          <meshStandardMaterial color="#e63946" transparent opacity={0.2} />
        </Cylinder>
        <Cylinder args={[2, 2, 0.02]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#e63946" transparent opacity={0.1} />
        </Cylinder>
      </group>
    </group>
  )
}
