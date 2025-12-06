'use client'

import { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { products } from '../../data/products'
import AuthModal from '../../components/AuthModal'
import CartSidebar from '../../components/CartSidebar'
import ReviewsSection from '../../components/ReviewsSection'

const ProductViewer360 = dynamic(() => import('../../components/ProductViewer360'), {
  ssr: false,
})

const ProductCustomizer = dynamic(() => import('../../components/ProductCustomizer'), {
  ssr: false,
})

export default function CustomizePage() {
  const [cartOpen, setCartOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('360view')
  const [selectedProduct, setSelectedProduct] = useState(products[0])

  const { addToCart, getCartCount } = useCart()
  const { user, logout } = useAuth()
  const { getWishlistCount } = useWishlist()

  const handleCustomize = (customization) => {
    const customProduct = {
      id: 'custom-' + Date.now(),
      name: 'Custom Sock Design',
      price: 29.99,
      image: '/images/custom-preview.png',
      description: `Base: ${customization.baseColor}, Pattern: ${customization.pattern}`,
      category: 'Custom',
    }
    addToCart(customProduct)
    setCartOpen(true)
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
            <li><Link href="/customize">Customize</Link></li>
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Design Your Perfect Socks
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
          Interactive 3D viewer and customizer
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 2rem 0'
      }}>
        <div style={{
          display: 'flex',
          gap: '1rem',
          borderBottom: '2px solid #e0e0e0',
          marginBottom: '2rem'
        }}>
          <button
            onClick={() => setActiveTab('360view')}
            style={{
              padding: '1rem 2rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === '360view' ? '3px solid #667eea' : 'none',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: activeTab === '360view' ? '#667eea' : '#666',
              transition: 'all 0.3s'
            }}
          >
            360° Product Viewer
          </button>
          <button
            onClick={() => setActiveTab('customize')}
            style={{
              padding: '1rem 2rem',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'customize' ? '3px solid #667eea' : 'none',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: activeTab === 'customize' ? '#667eea' : '#666',
              transition: 'all 0.3s'
            }}
          >
            Design Customizer
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem 4rem'
      }}>
        {activeTab === '360view' ? (
          <div>
            <div style={{
              marginBottom: '2rem',
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ marginBottom: '1rem' }}>Select a Product</h2>
              <div style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap'
              }}>
                {products.map(product => (
                  <button
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      background: selectedProduct.id === product.id ? '#667eea' : '#f5f5f5',
                      color: selectedProduct.id === product.id ? 'white' : '#333',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 500,
                      transition: 'all 0.3s'
                    }}
                  >
                    {product.name}
                  </button>
                ))}
              </div>
            </div>

            <ProductViewer360 imageUrl={selectedProduct.image} />

            <div style={{
              marginTop: '2rem',
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {selectedProduct.name}
              </h2>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
                  ${selectedProduct.price}
                </span>
                <span style={{ color: '#666' }}>
                  ⭐ {selectedProduct.rating} ({selectedProduct.reviewCount} reviews)
                </span>
              </div>
              <p style={{
                color: '#666',
                lineHeight: 1.6,
                marginBottom: '2rem'
              }}>
                {selectedProduct.description}
              </p>
              <button
                onClick={() => {
                  addToCart(selectedProduct)
                  setCartOpen(true)
                }}
                className="btn btn-primary"
                style={{
                  padding: '1rem 3rem',
                  fontSize: '1.1rem'
                }}
              >
                Add to Cart
              </button>
            </div>

            <ReviewsSection product={selectedProduct} />
          </div>
        ) : (
          <ProductCustomizer onCustomize={handleCustomize} />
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
