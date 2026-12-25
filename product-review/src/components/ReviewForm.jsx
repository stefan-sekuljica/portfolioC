import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  const [productTitle, setProductTitle] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('3')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = sessionStorage.getItem('authToken')

    const response = await fetch(`${API_URL}/api/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ productTitle, reviewText, rating }),
    })

    if (response.ok) {
      onSubmit({ id: Date.now(), productTitle, reviewText, rating })
      setProductTitle('')
      setReviewText('')
      setRating('3')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      <label htmlFor="productTitle">Product Title</label>
      <input
        id="productTitle"
        type="text"
        value={productTitle}
        onChange={(e) => setProductTitle(e.target.value)}
      />

      <label htmlFor="reviewText">Review</label>
      <textarea
        id="reviewText"
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
      />

      <label htmlFor="rating">Rating</label>
      <select
        id="rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

      <button type="submit">Post Review</button>
    </form>
  )
}

export default ReviewForm