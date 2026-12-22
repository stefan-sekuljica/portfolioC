import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const fetchReviews = async () => {
      const response = await fetch(`${API_URL}/api/reviews`)
      const data = await response.json()
      setReviews(data)
    }

    fetchReviews()
  }, [])

  const handleNewReview = (review) => {
    // TODO Task 4: add review to local state
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <strong>{review.productTitle}</strong>
            <p>{review.reviewText}</p>
            <small>Rating: {review.rating}/5</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewList