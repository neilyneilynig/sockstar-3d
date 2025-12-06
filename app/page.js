'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import SockImage3D from '../components/SockImage3D'
import AuthModal from '../components/AuthModal'
import CartSidebar from '../components/CartSidebar'
import MagneticButton from '../components/MagneticButton'
import MorphingBlobs from '../components/MorphingBlobs'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'

const ThreeBackground = dynamic(() => import('../components/ThreeBackground'), {
  ssr: false,
})

const FloatingOrbs = dynamic(() => import('../components/FloatingOrbs'), {
  ssr: false,
})

const CursorTrail3D = dynamic(() => import('../components/CursorTrail3D'), {
  ssr: false,
})

const Section3DBackground = dynamic(() => import('../components/Section3DBackground'), {
  ssr: false,
})

const FlyingProductImages = dynamic(() => import('../components/FlyingProductImages'), {
  ssr: false,
})

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { user, logout } = useAuth()
  const { getCartCount } = useCart()
  const { getWishlistCount } = useWishlist()

  return (
    <main>
      <CursorTrail3D />
      <FlyingProductImages />

      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <Link href="/" className="logo">SockStar</Link>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/customize">Customize</Link></li>
            <li>
              <Link href="/wishlist" style={{
                textDecoration: 'none',
                color: '#333',
                position: 'relative',
                fontSize: '1rem',
                fontWeight: 500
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
                  color: '#333',
                  position: 'relative'
                }}
              >
                Cart
                {getCartCount() > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-12px',
                    background: '#ff6b6b',
                    color: 'white',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    {getCartCount()}
                  </span>
                )}
              </button>
            </li>
            <li>
              {user ? (
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ color: '#333' }}>Hi, {user.name}</span>
                  <button
                    onClick={logout}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      color: '#666'
                    }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 1rem' }}
                >
                  Login
                </button>
              )}
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <MorphingBlobs />
        <ThreeBackground />
        <FloatingOrbs />
        <div className="hero-content">
          <h1>Elevate your wardrobe with our collection of premium socks</h1>
          <p>Discover the perfect blend of comfort, style, and quality</p>
          <div className="hero-buttons">
            <MagneticButton className="btn btn-primary">
              <Link href="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>
                Shop Now
              </Link>
            </MagneticButton>
            <MagneticButton className="btn btn-secondary">
              <a href="#patterns" style={{ color: 'inherit', textDecoration: 'none' }}>
                Explore Collection
              </a>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Vibrant Patterns Section */}
      <section id="patterns" className="section-grid" style={{ position: 'relative' }}>
        <Section3DBackground color="#ff6b6b" />
        <div className="section-content">
          <h2>Vibrant Patterns</h2>
          <p>
            Express yourself with our bold and colorful designs. Each pair tells a unique story,
            crafted with attention to detail and artistic flair. From geometric shapes to abstract
            art, our patterns are designed to make a statement.
          </p>
          <Link href="/shop" className="btn btn-primary">Discover More</Link>
        </div>
        <div className="section-image">
          <SockImage3D
            src="/images/JMZtECjCPVWHWtbopf3toE-4096x4096.webp"
            alt="Vibrant patterned socks collection"
          />
        </div>
      </section>

      {/* Perfect Fit Section */}
      <section id="fit" className="section-grid" style={{ position: 'relative' }}>
        <Section3DBackground color="#4ecdc4" />
        <div className="section-image">
          <SockImage3D
            src="/images/EFbe2L2Voe8FmB2vul6pOa-4096x4096.webp"
            alt="Perfect fit black geometric socks"
          />
        </div>
        <div className="section-content">
          <h2>Perfect Fit</h2>
          <p>
            Engineered for ultimate comfort and support. Our socks feature reinforced heels and toes,
            arch support, and a seamless design that stays in place all day. Available in multiple sizes
            to ensure the perfect fit for everyone.
          </p>
          <Link href="/shop" className="btn btn-primary">Shop Now</Link>
        </div>
      </section>

      {/* Comfort and Style Section */}
      <section id="comfort" className="section-grid" style={{ position: 'relative' }}>
        <Section3DBackground color="#95e1d3" />
        <div className="section-content">
          <h2>Comfort and Style</h2>
          <p>
            Where luxury meets everyday wear. Made from premium cotton blends with moisture-wicking
            technology, our socks keep your feet dry and comfortable throughout the day. Style doesn't
            have to compromise comfort anymore.
          </p>
          <Link href="/shop" className="btn btn-primary">Explore Now</Link>
        </div>
        <div className="section-image">
          <SockImage3D
            src="/images/HPnFq9ExdAVJBlXE7EqwyQ-4096x4096.webp"
            alt="Comfortable teal striped socks"
          />
        </div>
      </section>

      {/* Luxurious Socks Section */}
      <section id="luxury" className="section-grid" style={{ position: 'relative' }}>
        <Section3DBackground color="#f38181" />
        <div className="section-image">
          <SockImage3D
            src="/images/IbY2uYPG4YLIEPhj5qkcei-4096x4096.webp"
            alt="Luxurious cyan socks with colorful stripes"
          />
        </div>
        <div className="section-content">
          <h2>Luxurious Socks</h2>
          <p>
            Indulge in the finest materials and craftsmanship. Our luxury collection features
            premium fabrics including merino wool, cashmere blends, and Egyptian cotton.
            Each pair is a testament to quality and sophistication.
          </p>
          <Link href="/shop" className="btn btn-primary">Shop Now</Link>
        </div>
      </section>

      {/* Unique Socks Section */}
      <section id="unique" className="section-grid" style={{ position: 'relative' }}>
        <Section3DBackground color="#aa96da" />
        <div className="section-content">
          <h2>Unique Socks</h2>
          <p>
            Stand out from the crowd with our exclusive designs. Limited edition patterns,
            collaborations with artists, and seasonal collections that you won't find anywhere else.
            Be bold, be different, be uniquely you.
          </p>
          <Link href="/shop" className="btn btn-primary">Discover More</Link>
        </div>
        <div className="section-image">
          <SockImage3D
            src="/images/JZLSSD6Vk8IH9DRqOGYfoi-4096x4096.webp"
            alt="Unique orange socks with circular patterns"
          />
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-container">
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><Link href="/shop">Shop</Link></li>
              <li><a href="#patterns">Products</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li><a href="#faq">FAQs</a></li>
              <li><a href="#care">Care Instructions</a></li>
              <li><a href="#materials">Materials</a></li>
              <li><a href="#sizing">Sizing Guide</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Stay Connected</h3>
            <ul>
              <li><a href="#newsletter">Newsletter</a></li>
              <li><a href="#twitter">Twitter</a></li>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="#instagram">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 SockStar, Inc. All rights reserved</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </main>
  )
}
