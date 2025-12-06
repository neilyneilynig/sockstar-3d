'use client'

import { useEffect, useState } from 'react'

export default function CursorTrail3D() {
  const [trails, setTrails] = useState([])

  useEffect(() => {
    let trailId = 0

    const handleMouseMove = (e) => {
      const newTrail = {
        id: trailId++,
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now()
      }

      setTrails(prev => [...prev.slice(-15), newTrail])
    }

    window.addEventListener('mousemove', handleMouseMove)

    const interval = setInterval(() => {
      const now = Date.now()
      setTrails(prev => prev.filter(trail => now - trail.timestamp < 1000))
    }, 50)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
      {trails.map((trail, index) => {
        const age = Date.now() - trail.timestamp
        const opacity = 1 - (age / 1000)
        const scale = 1 - (age / 1000) * 0.5

        return (
          <div
            key={trail.id}
            style={{
              position: 'absolute',
              left: trail.x,
              top: trail.y,
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(170, 150, 218, ${opacity}) 0%, rgba(170, 150, 218, 0) 70%)`,
              transform: `translate(-50%, -50%) scale(${scale})`,
              transition: 'opacity 0.3s ease-out',
              opacity: opacity,
              pointerEvents: 'none'
            }}
          />
        )
      })}
    </div>
  )
}
