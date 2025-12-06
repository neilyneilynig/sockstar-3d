'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { products } from '../data/products'

export default function FlyingProductImages() {
  const [flyingImages, setFlyingImages] = useState([])
  let imageId = 0

  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random product image
      const randomProduct = products[Math.floor(Math.random() * products.length)]

      // Random start and end positions
      const startSide = Math.random() > 0.5 ? 'left' : 'right'
      const startX = startSide === 'left' ? -200 : window.innerWidth + 200
      const startY = Math.random() * window.innerHeight

      const endSide = startSide === 'left' ? 'right' : 'left'
      const endX = endSide === 'left' ? -200 : window.innerWidth + 200
      const endY = Math.random() * window.innerHeight

      const newImage = {
        id: imageId++,
        src: randomProduct.image,
        name: randomProduct.name,
        startX,
        startY,
        endX,
        endY,
        timestamp: Date.now()
      }

      setFlyingImages(prev => [...prev, newImage])

      // Remove after animation completes
      setTimeout(() => {
        setFlyingImages(prev => prev.filter(img => img.id !== newImage.id))
      }, 3000)
    }, 2500) // New sock every 2.5 seconds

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
      zIndex: 100,
      overflow: 'hidden'
    }}>
      {flyingImages.map(img => (
        <div
          key={img.id}
          style={{
            position: 'absolute',
            left: img.startX,
            top: img.startY,
            width: '200px',
            height: '200px',
            animation: `flyAcross-${img.id} 3s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
            '--endX': `${img.endX}px`,
            '--endY': `${img.endY}px`,
            '--startX': `${img.startX}px`,
            '--startY': `${img.startY}px`,
            filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.3))',
            transform: 'rotate(0deg)',
          }}
        >
          <style jsx>{`
            @keyframes flyAcross-${img.id} {
              0% {
                left: ${img.startX}px;
                top: ${img.startY}px;
                transform: rotate(0deg) scale(0.5);
                opacity: 0;
              }
              10% {
                opacity: 1;
                transform: rotate(10deg) scale(1);
              }
              50% {
                transform: rotate(${Math.random() * 360}deg) scale(1.1);
              }
              90% {
                opacity: 1;
                transform: rotate(${Math.random() * 360}deg) scale(0.9);
              }
              100% {
                left: ${img.endX}px;
                top: ${img.endY}px;
                transform: rotate(${Math.random() * 720}deg) scale(0.3);
                opacity: 0;
              }
            }
          `}</style>

          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '16px',
            overflow: 'hidden',
            position: 'relative',
            background: 'white',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
          }}>
            <Image
              src={img.src}
              alt={img.name}
              fill
              style={{ objectFit: 'cover' }}
              unoptimized
            />
          </div>
        </div>
      ))}
    </div>
  )
}
