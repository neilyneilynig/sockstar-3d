'use client'

import { useRef, useState } from 'react'

export default function TiltCard({ children, intensity = 15 }) {
  const cardRef = useRef(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    const rotateY = (mouseX / rect.width) * intensity
    const rotateX = -(mouseY / rect.height) * intensity

    setRotation({ x: rotateX, y: rotateY })
  }

  const handleMouseEnter = () => {
    setIsHovering(true)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setRotation({ x: 0, y: 0 })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transition: 'transform 0.1s ease-out'
      }}
    >
      <div
        style={{
          transform: isHovering
            ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.02)`
            : 'rotateX(0deg) rotateY(0deg) scale(1)',
          transition: isHovering
            ? 'transform 0.1s ease-out'
            : 'transform 0.3s ease-out',
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
      >
        <div
          style={{
            transform: 'translateZ(50px)',
            transformStyle: 'preserve-3d'
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
