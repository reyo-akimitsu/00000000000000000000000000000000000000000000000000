"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Box, Cylinder, Sphere } from "@react-three/drei"
import type * as THREE from "three"

export default function AboutModel() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group ref={groupRef} scale={1.5}>
      {/* Central Hub */}
      <Cylinder args={[1, 1, 0.3]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#e63946" />
      </Cylinder>

      {/* Orbiting Elements */}
      <group rotation={[0, 0, 0]}>
        {/* Printing Services */}
        <Box args={[0.4, 0.4, 0.1]} position={[2, 0, 0]}>
          <meshStandardMaterial color="#3a86ff" />
        </Box>

        <Box args={[0.4, 0.4, 0.1]} position={[-2, 0, 0]}>
          <meshStandardMaterial color="#ffbe0b" />
        </Box>

        <Box args={[0.4, 0.4, 0.1]} position={[0, 0, 2]}>
          <meshStandardMaterial color="#06d6a0" />
        </Box>

        <Box args={[0.4, 0.4, 0.1]} position={[0, 0, -2]}>
          <meshStandardMaterial color="#f72585" />
        </Box>
      </group>

      {/* Connecting Lines */}
      <Cylinder args={[0.05, 0.05, 2]} position={[1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#666" />
      </Cylinder>
      <Cylinder args={[0.05, 0.05, 2]} position={[-1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#666" />
      </Cylinder>
      <Cylinder args={[0.05, 0.05, 2]} position={[0, 0, 1]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#666" />
      </Cylinder>
      <Cylinder args={[0.05, 0.05, 2]} position={[0, 0, -1]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#666" />
      </Cylinder>

      {/* Floating Particles */}
      <Sphere args={[0.1]} position={[1.5, 1, 1]}>
        <meshStandardMaterial color="#e63946" />
      </Sphere>
      <Sphere args={[0.1]} position={[-1.5, -1, -1]}>
        <meshStandardMaterial color="#3a86ff" />
      </Sphere>
      <Sphere args={[0.1]} position={[1, -1.5, 0.5]}>
        <meshStandardMaterial color="#ffbe0b" />
      </Sphere>
    </group>
  )
}
