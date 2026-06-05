import StarRating from './StarRating'

function ReviewCard({ rating, body, date, author, isOwn, onEdit, onDelete }) {
  const initials = author
    ? author.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <div className="review-card">
      <div className="review-card-top">
        <div className="review-meta">
          <div className="review-avatar">{initials}</div>
          <div>
            <span className="review-author">
              {author}{isOwn && ' (you)'}
            </span>
            <span className="review-date">{date}</span>
          </div>
        </div>
        <StarRating rating={rating} />
      </div>
      <p className="review-body">{body}</p>
      {(onEdit || onDelete) && (
        <div className="review-actions">
          {onEdit && <button className="btn-edit" onClick={onEdit}>Edit</button>}
          {onDelete && <button className="btn-delete" onClick={onDelete}>Delete</button>}
        </div>
      )}
    </div>
  )
}

export default ReviewCard
