'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

function Orb({ position, color, speed }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.3
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  )
}

function FloatingShapes() {
  const shapes = [
    { position: [-3, 0, -2], color: '#ff6b6b', speed: 1 },
    { position: [3, 1, -1], color: '#4ecdc4', speed: 1.2 },
    { position: [-2, -1, -3], color: '#95e1d3', speed: 0.8 },
    { position: [2, -2, -2], color: '#f38181', speed: 1.5 },
    { position: [0, 2, -1], color: '#aa96da', speed: 1.1 },
  ]

  return (
    <>
      {shapes.map((shape, i) => (
        <Orb key={i} {...shape} />
      ))}
    </>
  )
}

export default function FloatingOrbs() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 5
    }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <FloatingShapes />
      </Canvas>
    </div>
  )
}
