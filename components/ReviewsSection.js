'use client'

export default function ReviewsSection({ product }) {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span
        key={index}
        style={{
          color: index < Math.floor(rating) ? '#ffc107' : '#e0e0e0',
          fontSize: '1.2rem',
          marginRight: '0.25rem'
        }}
      >
        ★
      </span>
    ))
  }

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '2rem',
        paddingBottom: '1.5rem',
        borderBottom: '2px solid #f0f0f0'
      }}>
        <div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#333' }}>
            {product.rating}
          </div>
          <div>{renderStars(product.rating)}</div>
          <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
            Based on {product.reviewCount} reviews
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Customer Reviews</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {product.reviews.map(review => (
          <div
            key={review.id}
            style={{
              padding: '1.5rem',
              background: '#f9f9f9',
              borderRadius: '8px',
              transition: 'transform 0.3s',
              cursor: 'default'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.75rem'
            }}>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
                  {review.author}
                </div>
                <div>{renderStars(review.rating)}</div>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#888' }}>
                {new Date(review.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            </div>
            <p style={{ color: '#555', lineHeight: 1.6, margin: 0 }}>
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
