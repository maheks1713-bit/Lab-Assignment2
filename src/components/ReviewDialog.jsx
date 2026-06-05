import { useState } from 'react'

function ReviewDialog({ onClose, onSubmit, initial }) {
  const [rating, setRating] = useState(initial?.rating ?? 0)
  const [hovered, setHovered] = useState(0)
  const [body, setBody] = useState(initial?.body ?? '')
  const [error, setError] = useState('')

  function handleSubmit() {
    if (rating === 0) { setError('Please select a star rating.'); return }
    if (!body.trim()) { setError('Please write your review.'); return }
    onSubmit({ rating, body })
    onClose()
  }

  const isEdit = Boolean(initial)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? 'Edit Review' : 'Write a Review'}</h2>
          <button className="modal-close" onClick={onClose}>&#10005;</button>
        </div>

        {error && <div className="modal-error">{error}</div>}

        <div className="modal-field">
          <label>Your rating</label>
          <div className="star-input">
            {[1, 2, 3, 4, 5].map(n => (
              <span
                key={n}
                className={`star-btn ${n <= (hovered || rating) ? 'active' : ''}`}
                onClick={() => setRating(n)}
                onMouseEnter={() => setHovered(n)}
                onMouseLeave={() => setHovered(0)}
              >
                {n <= (hovered || rating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          {rating > 0 && (
            <span className="rating-label">{rating} of 5</span>
          )}
        </div>

        <div className="modal-field">
          <label>Your review</label>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="What was your experience living here? Cover maintenance, responsiveness, noise, pests, deposit handling, and anything future tenants should know."
            rows={5}
          />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-submit-review" onClick={handleSubmit}>
            {isEdit ? 'Save Changes' : 'Submit Review'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewDialog
