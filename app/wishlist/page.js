'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useWishlist } from '../../contexts/WishlistContext'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import AuthModal from '../../components/AuthModal'
import CartSidebar from '../../components/CartSidebar'

export default function WishlistPage() {
  const [cartOpen, setCartOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const { wishlist, removeFromWishlist, getWishlistCount } = useWishlist()
  const { addToCart, getCartCount } = useCart()
  const { user, logout } = useAuth()

  const handleAddToCart = (product) => {
    addToCart(product)
    setCartOpen(true)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        style={{
          color: index < Math.floor(rating) ? '#ffc107' : '#e0e0e0',
          fontSize: '0.9rem'
        }}
      >
        ★
      </span>
    ))
  }

  return (
    <div>
      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <Link href="/" className="logo">SockStar</Link>
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li>
              <Link href="/wishlist" style={{
                textDecoration: 'none',
                color: 'inherit',
                position: 'relative'
              }}>
                Wishlist ({getWishlistCount()})
              </Link>
            </li>
            <li>
              <button
                onClick={() => setCartOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 500,
                  position: 'relative'
                }}
              >
                Cart ({getCartCount()})
              </button>
            </li>
            <li>
              {user ? (
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span>Hi, {user.name}</span>
                  <button
                    onClick={logout}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 500
                  }}
                >
                  Login
                </button>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        padding: '8rem 2rem 4rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Your Wishlist</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          Save your favorite socks for later
        </p>
      </div>

      {/* Wishlist Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '4rem 2rem',
        minHeight: '50vh'
      }}>
        {wishlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#666' }}>Your wishlist is empty</h2>
            <p style={{ marginBottom: '2rem', color: '#888' }}>
              Browse our collection and save your favorites!
            </p>
            <Link href="/shop" className="btn btn-primary">
              Shop Now
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {wishlist.map(product => (
              <div
                key={product.id}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  background: 'white',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ position: 'relative', height: '280px' }}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <button
                    onClick={() => removeFromWishlist(product.id)}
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
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                      transition: 'transform 0.2s',
                      fontSize: '1.5rem'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    ❤️
                  </button>
                </div>

                <div style={{ padding: '1.5rem' }}>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#888',
                    marginBottom: '0.5rem'
                  }}>
                    {product.category}
                  </div>
                  <h3 style={{
                    fontSize: '1.2rem',
                    marginBottom: '0.5rem'
                  }}>
                    {product.name}
                  </h3>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.75rem'
                  }}>
                    {renderStars(product.rating)}
                    <span style={{ fontSize: '0.9rem', color: '#666' }}>
                      {product.rating}
                    </span>
                  </div>
                  <p style={{
                    color: '#666',
                    fontSize: '0.9rem',
                    marginBottom: '1rem',
                    lineHeight: 1.5
                  }}>
                    {product.description.substring(0, 80)}...
                  </p>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold'
                    }}>
                      ${product.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn btn-primary"
                      style={{ padding: '0.75rem 1.5rem' }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </div>
  )
}
