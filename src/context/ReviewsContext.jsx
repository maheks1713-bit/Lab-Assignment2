import { createContext, useContext, useState } from 'react'
import { initialReviews } from '../data/mockData'

const ReviewsContext = createContext()

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(initialReviews)

  function addReview(review) {
    setReviews(prev => [
      { ...review, id: Date.now() },
      ...prev,
    ])
  }

  function deleteReview(id) {
    setReviews(prev => prev.filter(r => r.id !== id))
  }

  function updateReview(id, data) {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, ...data } : r))
  }

  return (
    <ReviewsContext.Provider value={{ reviews, addReview, deleteReview, updateReview }}>
      {children}
    </ReviewsContext.Provider>
  )
}

export function useReviews() {
  return useContext(ReviewsContext)
}
