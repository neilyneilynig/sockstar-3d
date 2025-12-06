'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

function RotatingProduct({ texture, autoRotate }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={meshRef}>
      {/* Main sock body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 0.6, 2.5, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          map={texture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Foot part */}
      <mesh position={[0, -1.5, 0.8]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.5, 1.8, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          map={texture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Toe cap */}
      <mesh position={[0, -1.5, 1.8]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#ffffff"
          map={texture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

export default function ProductViewer360({ imageUrl }) {
  const [autoRotate, setAutoRotate] = useState(true)
  const [texture, setTexture] = useState(null)

  // Load texture
  useState(() => {
    if (imageUrl) {
      const loader = new THREE.TextureLoader()
      loader.load(imageUrl, (loadedTexture) => {
        loadedTexture.wrapS = THREE.RepeatWrapping
        loadedTexture.wrapT = THREE.RepeatWrapping
        loadedTexture.repeat.set(2, 2)
        setTexture(loadedTexture)
      })
    }
  }, [imageUrl])

  return (
    <div style={{
      width: '100%',
      height: '500px',
      borderRadius: '12px',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
    }}>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <spotLight position={[-5, 5, 5]} intensity={0.5} />

        {/* Environment for reflections */}
        <Environment preset="sunset" />

        {/* Product */}
        <RotatingProduct texture={texture} autoRotate={autoRotate} />

        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <shadowMaterial opacity={0.3} />
        </mesh>

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4}
          maxDistance={10}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>

      {/* Control buttons */}
      <div style={{
        position: 'absolute',
        bottom: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '1rem',
        background: 'rgba(255,255,255,0.9)',
        padding: '0.75rem 1.5rem',
        borderRadius: '50px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          style={{
            background: autoRotate ? '#667eea' : '#e0e0e0',
            color: autoRotate ? 'white' : '#666',
            border: 'none',
            borderRadius: '20px',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
            fontWeight: 500,
            transition: 'all 0.3s'
          }}
        >
          {autoRotate ? 'Stop Rotation' : 'Auto Rotate'}
        </button>
        <span style={{
          color: '#666',
          fontSize: '0.9rem',
          display: 'flex',
          alignItems: 'center',
          padding: '0 0.5rem'
        }}>
          Drag to rotate • Scroll to zoom
        </span>
      </div>
    </div>
  )
}
