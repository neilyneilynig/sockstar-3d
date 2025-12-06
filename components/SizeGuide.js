'use client'

import { useState } from 'react'

export default function SizeGuide({ isOpen, onClose }) {
  const [selectedSize, setSelectedSize] = useState('M')

  if (!isOpen) return null

  const sizeData = [
    { size: 'S', usSize: '6-8', euSize: '39-41', ukSize: '6-7.5', footLength: '24-26 cm' },
    { size: 'M', usSize: '8-10', euSize: '41-43', ukSize: '7.5-9', footLength: '26-28 cm' },
    { size: 'L', usSize: '10-12', euSize: '43-45', ukSize: '9-10.5', footLength: '28-30 cm' },
    { size: 'XL', usSize: '12-14', euSize: '45-47', ukSize: '10.5-12', footLength: '30-32 cm' },
  ]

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
        backdropFilter: 'blur(5px)'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '700px',
          width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          padding: '2.5rem',
          position: 'relative',
          maxHeight: '90vh',
          overflow: 'auto'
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
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
          }}
        >
          ×
        </button>

        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
          Size Guide
        </h2>

        {/* Visual foot measurement */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          padding: '2rem',
          marginBottom: '2rem',
          color: 'white'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>How to Measure</h3>
          <ol style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>Stand on a piece of paper with your heel against a wall</li>
            <li>Mark the longest part of your foot on the paper</li>
            <li>Measure the distance from the wall to the mark</li>
            <li>Use the table below to find your size</li>
          </ol>
        </div>

        {/* Size selector for preview */}
        <div style={{ marginBottom: '2rem' }}>
          <label style={{
            display: 'block',
            fontWeight: 600,
            marginBottom: '1rem',
            fontSize: '1.1rem'
          }}>
            Select Size to Preview
          </label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {sizeData.map(item => (
              <button
                key={item.size}
                onClick={() => setSelectedSize(item.size)}
                style={{
                  padding: '0.75rem 1.5rem',
                  border: selectedSize === item.size ? '3px solid #667eea' : '2px solid #e0e0e0',
                  background: selectedSize === item.size ? '#f0f4ff' : 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  transition: 'all 0.2s'
                }}
              >
                {item.size}
              </button>
            ))}
          </div>
        </div>

        {/* Size table */}
        <div style={{
          overflow: 'auto',
          border: '2px solid #e0e0e0',
          borderRadius: '12px'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse'
          }}>
            <thead>
              <tr style={{
                background: '#f5f5f5',
                borderBottom: '2px solid #e0e0e0'
              }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Size</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>US</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>EU</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>UK</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Foot Length</th>
              </tr>
            </thead>
            <tbody>
              {sizeData.map((item, index) => (
                <tr
                  key={item.size}
                  style={{
                    background: selectedSize === item.size ? '#f0f4ff' : 'white',
                    borderBottom: index < sizeData.length - 1 ? '1px solid #e0e0e0' : 'none',
                    transition: 'background 0.2s'
                  }}
                >
                  <td style={{ padding: '1rem', fontWeight: 600, fontSize: '1.1rem' }}>
                    {item.size}
                  </td>
                  <td style={{ padding: '1rem' }}>{item.usSize}</td>
                  <td style={{ padding: '1rem' }}>{item.euSize}</td>
                  <td style={{ padding: '1rem' }}>{item.ukSize}</td>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{item.footLength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tip */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: '#fff3cd',
          borderRadius: '8px',
          borderLeft: '4px solid #ffc107'
        }}>
          <strong>💡 Pro Tip:</strong> If you're between sizes, we recommend sizing up for maximum comfort!
        </div>
      </div>
    </div>
  )
}
