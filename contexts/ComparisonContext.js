'use client'

import { createContext, useContext, useState } from 'react'

const ComparisonContext = createContext()

export function ComparisonProvider({ children }) {
  const [comparisonList, setComparisonList] = useState([])

  const addToComparison = (product) => {
    setComparisonList(prev => {
      if (prev.find(p => p.id === product.id)) return prev
      if (prev.length >= 3) return prev // Max 3 products
      return [...prev, product]
    })
  }

  const removeFromComparison = (productId) => {
    setComparisonList(prev => prev.filter(p => p.id !== productId))
  }

  const clearComparison = () => {
    setComparisonList([])
  }

  const isInComparison = (productId) => {
    return comparisonList.some(p => p.id === productId)
  }

  return (
    <ComparisonContext.Provider
      value={{
        comparisonList,
        addToComparison,
        removeFromComparison,
        clearComparison,
        isInComparison,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  )
}

export function useComparison() {
  const context = useContext(ComparisonContext)
  if (!context) {
    throw new Error('useComparison must be used within ComparisonProvider')
  }
  return context
}
