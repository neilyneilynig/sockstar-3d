'use client'

import './globals.css'
import { AuthProvider } from '../contexts/AuthContext'
import { CartProvider } from '../contexts/CartContext'
import { WishlistProvider } from '../contexts/WishlistContext'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>SockStar - Premium Socks Collection</title>
        <meta name="description" content="Elevate your wardrobe with our collection of premium socks" />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
