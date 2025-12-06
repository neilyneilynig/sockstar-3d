'use client'

import { useRef, useState } from 'react'

export default function MagneticButton({ children, className, ...props }) {
  const buttonRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const deltaX = e.clientX - centerX
    const deltaY = e.clientY - centerY

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const maxDistance = 100

    if (distance < maxDistance) {
      const strength = 0.3
      setPosition({
        x: deltaX * strength,
        y: deltaY * strength
      })
    }
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <button
      ref={buttonRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.2s ease-out',
        position: 'relative'
      }}
      {...props}
    >
      {children}
      <span className="magnetic-glow" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
        opacity: Math.min(Math.abs(position.x) + Math.abs(position.y)) / 50,
        pointerEvents: 'none',
        borderRadius: '8px',
        transition: 'opacity 0.2s'
      }} />
    </button>
  )
}
