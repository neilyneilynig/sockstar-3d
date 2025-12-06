'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import ImageZoom from './ImageZoom'

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart, onAddToWishlist, isInWishlist }) {
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (isOpen && product?.sizes?.length > 0) {
      setSelectedSize(product.sizes[0])
    }
  }, [isOpen, product])

  if (!isOpen || !product) return null

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        style={{
          color: index < Math.floor(rating) ? '#ffc107' : '#e0e0e0',
          fontSize: '1.2rem'
        }}
      >
        ★
      </span>
    ))
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '2rem',
        backdropFilter: 'blur(5px)',
        animation: 'fadeIn 0.3s ease-out'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '1000px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          animation: 'slideUp 0.3s ease-out',
          position: 'relative'
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            zIndex: 10,
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
        >
          ×
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          padding: '2rem'
        }}>
          {/* Image */}
          <div style={{
            position: 'relative',
            height: '500px',
            borderRadius: '12px',
            overflow: 'hidden'
          }}>
            <ImageZoom src={product.image} alt={product.name} zoomLevel={2.5} />

            {/* Wishlist button */}
            <button
              onClick={() => onAddToWishlist && onAddToWishlist(product)}
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                background: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '1.8rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {isInWishlist && isInWishlist(product.id) ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Details */}
          <div>
            <div style={{
              fontSize: '0.85rem',
              color: '#888',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '0.5rem'
            }}>
              {product.category}
            </div>

            <h2 style={{
              fontSize: '2.5rem',
              marginBottom: '1rem',
              lineHeight: 1.2
            }}>
              {product.name}
            </h2>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              {renderStars(product.rating)}
              <span style={{ color: '#666' }}>
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: '#667eea',
              marginBottom: '1.5rem'
            }}>
              ${product.price}
            </div>

            <p style={{
              color: '#666',
              lineHeight: 1.8,
              marginBottom: '2rem',
              fontSize: '1.05rem'
            }}>
              {product.description}
            </p>

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  fontSize: '1.1rem'
                }}>
                  Select Size
                </label>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '0.75rem 1.5rem',
                        border: selectedSize === size ? '2px solid #667eea' : '2px solid #e0e0e0',
                        background: selectedSize === size ? '#f0f4ff' : 'white',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '1rem',
                        transition: 'all 0.2s'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity selector */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                fontWeight: 600,
                marginBottom: '0.75rem',
                fontSize: '1.1rem'
              }}>
                Quantity
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '2px solid #e0e0e0',
                    background: 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}
                >
                  −
                </button>
                <span style={{ fontSize: '1.5rem', fontWeight: 600, minWidth: '40px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '2px solid #e0e0e0',
                    background: 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart button */}
            <button
              onClick={() => {
                if (onAddToCart) {
                  onAddToCart(product, quantity)
                  onClose()
                }
              }}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '1.25rem',
                fontSize: '1.2rem',
                fontWeight: 600
              }}
            >
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>

            {/* Stock info */}
            {product.stock && (
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: '#f0f4ff',
                borderRadius: '8px',
                color: '#667eea',
                fontSize: '0.95rem'
              }}>
                ✓ {product.stock} items in stock
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
