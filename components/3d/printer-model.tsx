"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Box, Cylinder, Sphere } from "@react-three/drei"
import type * as THREE from "three"

export default function PrinterModel() {
  const groupRef = useRef<THREE.Group>(null)
  const paperRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1
    }

    if (paperRef.current) {
      paperRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.05
    }
  })

  return (
    <group ref={groupRef} position={[0, -1, 0]} scale={1.2}>
      {/* Printer Base */}
      <Box args={[3, 0.5, 2]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color="#2c3e50" />
      </Box>

      {/* Printer Body */}
      <Box args={[2.5, 1.5, 1.8]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color="#34495e" />
      </Box>

      {/* Paper Tray */}
      <Box args={[2, 0.1, 1.5]} position={[0, 0.5, -0.5]}>
        <meshStandardMaterial color="#ecf0f1" />
      </Box>

      {/* Control Panel */}
      <Box args={[0.8, 0.3, 0.1]} position={[0.8, 0.2, 0.9]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Box>

      {/* Display Screen */}
      <Box args={[0.6, 0.2, 0.05]} position={[0.8, 0.2, 0.95]}>
        <meshStandardMaterial color="#00ff88" emissive="#004422" />
      </Box>

      {/* Paper Output */}
      <group ref={paperRef} position={[0, 0.8, 0.5]}>
        <Box args={[1.5, 0.02, 1]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </Box>
        <Box args={[1.4, 0.02, 0.9]} position={[0, 0.05, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </Box>
      </group>

      {/* Ink Cartridges */}
      <Cylinder args={[0.1, 0.1, 0.3]} position={[-0.5, 0.3, 0.3]}>
        <meshStandardMaterial color="#e63946" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 0.3]} position={[-0.2, 0.3, 0.3]}>
        <meshStandardMaterial color="#ffbe0b" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 0.3]} position={[0.1, 0.3, 0.3]}>
        <meshStandardMaterial color="#3a86ff" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 0.3]} position={[0.4, 0.3, 0.3]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>

      {/* Floating Print Elements */}
      <group position={[2, 1, 0]}>
        <Sphere args={[0.05]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#e63946" />
        </Sphere>
        <Sphere args={[0.05]} position={[0.3, 0.2, 0]}>
          <meshStandardMaterial color="#ffbe0b" />
        </Sphere>
        <Sphere args={[0.05]} position={[-0.2, 0.1, 0]}>
          <meshStandardMaterial color="#3a86ff" />
        </Sphere>
      </group>
    </group>
  )
}
