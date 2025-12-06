'use client'

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function CustomSock({ baseColor, patternColor, pattern }) {
  const meshRef = useRef()

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
    }
  })

  const getPatternTexture = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')

    // Fill base
    ctx.fillStyle = baseColor
    ctx.fillRect(0, 0, 512, 512)

    // Draw pattern
    ctx.fillStyle = patternColor

    if (pattern === 'dots') {
      for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
          ctx.beginPath()
          ctx.arc(i * 50 + 25, j * 50 + 25, 15, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    } else if (pattern === 'stripes') {
      for (let i = 0; i < 10; i++) {
        ctx.fillRect(i * 100, 0, 50, 512)
      }
    } else if (pattern === 'zigzag') {
      ctx.lineWidth = 20
      ctx.strokeStyle = patternColor
      for (let y = 0; y < 512; y += 50) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        for (let x = 0; x < 512; x += 50) {
          ctx.lineTo(x + 25, y + (x % 100 === 0 ? -25 : 25))
        }
        ctx.stroke()
      }
    } else if (pattern === 'checkers') {
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          if ((i + j) % 2 === 0) {
            ctx.fillRect(i * 64, j * 64, 64, 64)
          }
        }
      }
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    return texture
  }

  const texture = getPatternTexture()

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Main sock body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 0.6, 2.5, 32]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Foot part */}
      <mesh position={[0, -1.5, 0.8]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.5, 1.8, 32]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Toe cap */}
      <mesh position={[0, -1.5, 1.8]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

export default function ProductCustomizer({ onCustomize }) {
  const [baseColor, setBaseColor] = useState('#3498db')
  const [patternColor, setPatternColor] = useState('#e74c3c')
  const [pattern, setPattern] = useState('dots')

  const colors = [
    { name: 'Blue', value: '#3498db' },
    { name: 'Red', value: '#e74c3c' },
    { name: 'Green', value: '#2ecc71' },
    { name: 'Purple', value: '#9b59b6' },
    { name: 'Orange', value: '#e67e22' },
    { name: 'Teal', value: '#1abc9c' },
    { name: 'Pink', value: '#fd79a8' },
    { name: 'Yellow', value: '#f1c40f' },
    { name: 'Black', value: '#2c3e50' },
    { name: 'White', value: '#ecf0f1' }
  ]

  const patterns = [
    { name: 'Dots', value: 'dots' },
    { name: 'Stripes', value: 'stripes' },
    { name: 'Zigzag', value: 'zigzag' },
    { name: 'Checkers', value: 'checkers' },
    { name: 'Solid', value: 'solid' }
  ]

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '2rem',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>
        Customize Your Socks
      </h2>

      {/* 3D Preview */}
      <div style={{
        width: '100%',
        height: '400px',
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        marginBottom: '2rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1) inset'
      }}>
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 0, 6]} />

          <ambientLight intensity={0.6} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
            castShadow
          />
          <pointLight position={[-5, 3, 0]} intensity={0.5} />

          <CustomSock
            baseColor={baseColor}
            patternColor={patternColor}
            pattern={pattern}
          />

          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
            <planeGeometry args={[10, 10]} />
            <shadowMaterial opacity={0.2} />
          </mesh>

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={4}
            maxDistance={10}
          />
        </Canvas>
      </div>

      {/* Base Color Selection */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Base Color</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
          gap: '0.75rem'
        }}>
          {colors.map(color => (
            <button
              key={color.value}
              onClick={() => setBaseColor(color.value)}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '8px',
                border: baseColor === color.value ? '3px solid #333' : '2px solid #e0e0e0',
                background: color.value,
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: baseColor === color.value ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 6px rgba(0,0,0,0.1)'
              }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Pattern Color Selection */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Pattern Color</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
          gap: '0.75rem'
        }}>
          {colors.map(color => (
            <button
              key={color.value}
              onClick={() => setPatternColor(color.value)}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '8px',
                border: patternColor === color.value ? '3px solid #333' : '2px solid #e0e0e0',
                background: color.value,
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: patternColor === color.value ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 6px rgba(0,0,0,0.1)'
              }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Pattern Selection */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Pattern</h3>
        <div style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          {patterns.map(pat => (
            <button
              key={pat.value}
              onClick={() => setPattern(pat.value)}
              className="btn"
              style={{
                padding: '0.75rem 1.5rem',
                background: pattern === pat.value ? '#667eea' : '#f5f5f5',
                color: pattern === pat.value ? 'white' : '#333',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 500,
                transition: 'all 0.3s'
              }}
            >
              {pat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginTop: '2rem'
      }}>
        <button
          onClick={() => {
            if (onCustomize) {
              onCustomize({ baseColor, patternColor, pattern })
            }
          }}
          className="btn btn-primary"
          style={{
            flex: 1,
            padding: '1rem',
            fontSize: '1.1rem'
          }}
        >
          Add to Cart - $29.99
        </button>
        <button
          onClick={() => {
            setBaseColor('#3498db')
            setPatternColor('#e74c3c')
            setPattern('dots')
          }}
          className="btn btn-secondary"
          style={{
            padding: '1rem 2rem'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
