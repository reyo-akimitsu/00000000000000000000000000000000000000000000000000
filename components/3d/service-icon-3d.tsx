"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Box, Cylinder, Sphere } from "@react-three/drei"
import type * as THREE from "three"

interface ServiceIcon3DProps {
  type: string
  color: string
}

export default function ServiceIcon3D({ type, color }: ServiceIcon3DProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.2
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
    }
  })

  const renderModel = () => {
    switch (type) {
      case "brochure":
        return (
          <>
            <Box args={[1.5, 0.05, 1]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
            <Box args={[1.4, 0.05, 0.9]} position={[0, 0.1, 0]}>
              <meshStandardMaterial color="#ffffff" />
            </Box>
            <Box args={[1.3, 0.05, 0.8]} position={[0, 0.2, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
          </>
        )

      case "printer":
        return (
          <>
            <Box args={[1.5, 0.8, 1]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
            <Box args={[1.2, 0.1, 0.8]} position={[0, 0.5, 0]}>
              <meshStandardMaterial color="#ffffff" />
            </Box>
            <Cylinder args={[0.1, 0.1, 0.3]} position={[0.3, 0.6, 0]}>
              <meshStandardMaterial color="#000000" />
            </Cylinder>
          </>
        )

      case "business":
        return (
          <>
            <Box args={[1, 1.4, 0.05]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
            <Box args={[0.8, 0.6, 0.05]} position={[0, 0.2, 0.1]}>
              <meshStandardMaterial color="#ffffff" />
            </Box>
            <Sphere args={[0.1]} position={[0, -0.3, 0.15]}>
              <meshStandardMaterial color={color} />
            </Sphere>
          </>
        )

      case "package":
        return (
          <>
            <Box args={[1.2, 1.2, 1.2]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
            <Box args={[1.1, 0.1, 1.1]} position={[0, 0.6, 0]}>
              <meshStandardMaterial color="#ffffff" />
            </Box>
            <Box args={[0.1, 0.3, 0.1]} position={[0, 0.8, 0]}>
              <meshStandardMaterial color="#666666" />
            </Box>
          </>
        )

      case "banner":
        return (
          <>
            <Box args={[2, 1.2, 0.05]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Box>
            <Cylinder args={[0.05, 0.05, 1.5]} position={[-1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <meshStandardMaterial color="#666666" />
            </Cylinder>
            <Cylinder args={[0.05, 0.05, 1.5]} position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <meshStandardMaterial color="#666666" />
            </Cylinder>
          </>
        )

      case "custom":
        return (
          <>
            <Cylinder args={[0.6, 0.8, 1]} position={[0, 0, 0]}>
              <meshStandardMaterial color={color} />
            </Cylinder>
            <Cylinder args={[0.7, 0.7, 0.1]} position={[0, 0.6, 0]}>
              <meshStandardMaterial color="#ffffff" />
            </Cylinder>
            <Cylinder args={[0.2, 0.2, 0.3]} position={[0, 0.8, 0]}>
              <meshStandardMaterial color={color} />
            </Cylinder>
          </>
        )

      default:
        return (
          <Box args={[1, 1, 1]}>
            <meshStandardMaterial color={color} />
          </Box>
        )
    }
  }

  return (
    <group ref={groupRef} scale={0.8}>
      {renderModel()}
    </group>
  )
}
