'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'

export default function ImageZoom({ src, alt, zoomLevel = 2 }) {
  const [isZooming, setIsZooming] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    setPosition({ x, y })
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsZooming(true)}
      onMouseLeave={() => setIsZooming(false)}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        cursor: isZooming ? 'zoom-in' : 'default'
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{
          objectFit: 'cover',
          transform: isZooming ? `scale(${zoomLevel})` : 'scale(1)',
          transformOrigin: `${position.x}% ${position.y}%`,
          transition: 'transform 0.2s ease-out'
        }}
      />

      {isZooming && (
        <div
          style={{
            position: 'absolute',
            top: position.y + '%',
            left: position.x + '%',
            transform: 'translate(-50%, -50%)',
            width: '150px',
            height: '150px',
            border: '3px solid white',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(0,0,0,0.3), inset 0 0 20px rgba(255,255,255,0.2)',
            pointerEvents: 'none',
            background: `url(${src})`,
            backgroundSize: `${zoomLevel * 100}%`,
            backgroundPosition: `${position.x}% ${position.y}%`,
            opacity: 0.9,
            animation: 'pulse 0.3s ease-out'
          }}
        />
      )}

      <style jsx>{`
        @keyframes pulse {
          from {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0;
          }
          to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  )
}
