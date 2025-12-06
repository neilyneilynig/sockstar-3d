'use client'

import Image from 'next/image'
import { useComparison } from '../contexts/ComparisonContext'

export default function ProductComparison({ isOpen, onClose }) {
  const { comparisonList, removeFromComparison, clearComparison } = useComparison()

  if (!isOpen) return null

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        style={{
          color: index < Math.floor(rating) ? '#ffc107' : '#e0e0e0',
          fontSize: '1rem'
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
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '2rem',
        backdropFilter: 'blur(5px)'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '1400px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          padding: '2rem'
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>
            Compare Products ({comparisonList.length}/3)
          </h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {comparisonList.length > 0 && (
              <button
                onClick={clearComparison}
                style={{
                  padding: '0.75rem 1.5rem',
                  background: '#f5f5f5',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 500
                }}
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              style={{
                padding: '0.75rem 1.5rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              Close
            </button>
          </div>
        </div>

        {comparisonList.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#666'
          }}>
            <h3>No products to compare</h3>
            <p>Add products to compare their features side by side</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${comparisonList.length}, 1fr)`,
            gap: '2rem'
          }}>
            {comparisonList.map(product => (
              <div
                key={product.id}
                style={{
                  border: '2px solid #e0e0e0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {/* Remove button */}
                <button
                  onClick={() => removeFromComparison(product.id)}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '35px',
                    height: '35px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    zIndex: 10,
                    fontSize: '1.2rem'
                  }}
                >
                  ×
                </button>

                {/* Image */}
                <div style={{ position: 'relative', height: '300px' }}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                {/* Details */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                    {product.name}
                  </h3>

                  <div style={{ marginBottom: '1rem' }}>
                    {renderStars(product.rating)}
                    <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.25rem' }}>
                      {product.rating} ({product.reviewCount} reviews)
                    </div>
                  </div>

                  <div style={{
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    color: '#667eea',
                    marginBottom: '1rem'
                  }}>
                    ${product.price}
                  </div>

                  {/* Feature list */}
                  <div style={{
                    borderTop: '2px solid #f0f0f0',
                    paddingTop: '1rem'
                  }}>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <strong>Category:</strong> {product.category}
                    </div>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <strong>Colors:</strong> {product.colors?.join(', ') || 'N/A'}
                    </div>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <strong>Sizes:</strong> {product.sizes?.join(', ') || 'N/A'}
                    </div>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <strong>Stock:</strong> {product.stock} available
                    </div>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <strong>Description:</strong>
                      <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.25rem', lineHeight: 1.5 }}>
                        {product.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
