'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'

function FlyingSock({ startPos, endPos, delay, color, onComplete }) {
  const meshRef = useRef()
  const [progress, setProgress] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  useFrame((state, delta) => {
    if (!started || !meshRef.current) return

    setProgress(prev => {
      const newProgress = prev + delta * 0.3
      if (newProgress >= 1) {
        if (onComplete) onComplete()
        return 0
      }
      return newProgress
    })

    // Bezier curve for flying path
    const t = progress
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...startPos),
      new THREE.Vector3(
        (startPos[0] + endPos[0]) / 2,
        Math.max(startPos[1], endPos[1]) + 3,
        (startPos[2] + endPos[2]) / 2 - 2
      ),
      new THREE.Vector3(...endPos)
    )

    const position = curve.getPoint(t)
    meshRef.current.position.copy(position)

    // Rotation during flight
    meshRef.current.rotation.y = t * Math.PI * 4
    meshRef.current.rotation.x = Math.sin(t * Math.PI * 2) * 0.5
  })

  return (
    <group ref={meshRef}>
      {/* Sock body */}
      <mesh>
        <capsuleGeometry args={[0.15, 0.8, 8, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Sock cuff */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.17, 0.15, 0.15, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Trail particles */}
      <mesh position={[0, 0, -0.5]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}

export default function FlyingSocks() {
  const [socks, setSocks] = useState([])
  const sockId = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const positions = [
        { start: [-4, 0, 0], end: [4, 0, 0], color: '#ff6b6b' },
        { start: [4, 2, 0], end: [-4, -2, 0], color: '#4ecdc4' },
        { start: [-3, -1, 0], end: [3, 2, 0], color: '#95e1d3' },
        { start: [3, 1, 0], end: [-3, -1, 0], color: '#f38181' },
      ]

      const randomSock = positions[Math.floor(Math.random() * positions.length)]
      const newSock = {
        id: sockId.current++,
        ...randomSock,
        delay: Math.random() * 1000
      }

      setSocks(prev => [...prev, newSock])

      // Clean up old socks
      setTimeout(() => {
        setSocks(prev => prev.filter(s => s.id !== newSock.id))
      }, 5000)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 50
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        {socks.map(sock => (
          <FlyingSock
            key={sock.id}
            startPos={sock.start}
            endPos={sock.end}
            delay={sock.delay}
            color={sock.color}
          />
        ))}
      </Canvas>
    </div>
  )
}
