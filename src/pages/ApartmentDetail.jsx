import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReviews } from '../context/ReviewsContext'
import { apartments } from '../data/mockData'
import StarRating from '../components/StarRating'
import AISummary from '../components/AISummary'
import ReviewCard from '../components/ReviewCard'
import ReviewDialog from '../components/ReviewDialog'
import '../styles/ApartmentDetail.css'

function RatingBreakdown({ reviews }) {
  const counts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => Math.round(r.rating) === star).length,
  }))
  const max = Math.max(...counts.map(c => c.count), 1)
  return (
    <div className="rating-breakdown">
      <h3>Rating Breakdown</h3>
      {counts.map(({ star, count }) => (
        <div key={star} className="rb-row">
          <span className="rb-star">{star}</span>
          <div className="rb-bar-wrap">
            <div className="rb-bar" style={{ width: `${(count / max) * 100}%` }} />
          </div>
          <span className="rb-count">{count}</span>
        </div>
      ))}
    </div>
  )
}

function ApartmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { reviews, addReview, deleteReview, updateReview } = useReviews()
  const [showDialog, setShowDialog] = useState(false)
  const [editReview, setEditReview] = useState(null)
  const [search, setSearch] = useState('')

  const apt = apartments.find(a => a.id === Number(id))

  if (!apt) {
    return (
      <div className="detail-not-found">
        <p>Apartment not found.</p>
        <Link to="/dashboard">Back to dashboard</Link>
      </div>
    )
  }

  const aptReviews = reviews.filter(r => r.aptId === apt.id)
  const avgRating = aptReviews.length
    ? (aptReviews.reduce((s, r) => s + r.rating, 0) / aptReviews.length).toFixed(1)
    : apt.rating.toFixed(1)

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  function handleLogout() { logout(); navigate('/login') }

  function handleSubmitReview(data) {
    addReview({
      aptId: apt.id,
      userId: user?.id ?? 'alex',
      author: user?.name ?? 'Anonymous',
      rating: data.rating,
      body: data.body,
      date: new Date().toISOString().slice(0, 10),
    })
  }

  function handleSaveEdit(data) {
    updateReview(editReview.id, { rating: data.rating, body: data.body })
    setEditReview(null)
  }

  return (
    <div className="detail-page">
      <nav className="navbar">
        <span className="nav-logo">TenantTrails</span>
        <div className="nav-search">
          <span className="search-icon">&#128269;</span>
          <input
            type="text"
            placeholder="Search apartments by address or neighbourhood..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') navigate(`/dashboard?q=${search}`) }}
          />
        </div>
        <div className="nav-user">
          <div
            className="user-avatar clickable"
            onClick={() => navigate('/profile')}
            title="View profile"
          >
            {initials}
          </div>
          <span className="user-name">{user?.name}</span>
          <button className="btn-signout" onClick={handleLogout}>Sign out</button>
        </div>
      </nav>

      <main className="detail-main">
        <Link to="/dashboard" className="back-link">&#8592; Back to all apartments</Link>

        <div className="detail-grid">
          <div className="detail-content">
            <div className="detail-header-card">
              <div className="detail-header-left">
                <h1>{apt.name}</h1>
                <p className="detail-address">
                  <span>&#128205;</span> {apt.address} &middot; {apt.neighbourhood}
                </p>
                <p className="detail-description">{apt.description}</p>
              </div>
              <div className="detail-header-right">
                <span className="detail-big-rating">{avgRating}</span>
                <StarRating rating={Number(avgRating)} />
                <span className="detail-review-count">{aptReviews.length} {aptReviews.length === 1 ? 'review' : 'reviews'}</span>
              </div>
            </div>

            {apt.aiSummary && (
              <AISummary summary={apt.aiSummary} issues={apt.aiIssues} />
            )}

            <div className="reviews-section">
              <div className="reviews-section-header">
                <h2>Reviews ({aptReviews.length})</h2>
                <button className="btn-write-review" onClick={() => setShowDialog(true)}>
                  + Write a Review
                </button>
              </div>

              {aptReviews.length === 0 && (
                <p className="no-reviews">No reviews yet. Be the first to write one!</p>
              )}

              {aptReviews.map(r => (
                <ReviewCard
                  key={r.id}
                  rating={r.rating}
                  body={r.body}
                  date={r.date}
                  author={r.author}
                  isOwn={r.userId === (user?.id ?? 'alex')}
                  onEdit={r.userId === (user?.id ?? 'alex') ? () => setEditReview(r) : null}
                  onDelete={r.userId === (user?.id ?? 'alex') ? () => deleteReview(r.id) : null}
                />
              ))}
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="sidebar-card">
              <h3>Property Info</h3>
              <dl className="property-info">
                <dt>Landlord</dt><dd>{apt.landlord}</dd>
                <dt>Units</dt><dd>{apt.units}</dd>
                <dt>Year built</dt><dd>{apt.yearBuilt}</dd>
                <dt>Neighbourhood</dt><dd>{apt.neighbourhood}</dd>
              </dl>
            </div>
            <RatingBreakdown reviews={aptReviews} />
            <button className="btn-write-review-sidebar" onClick={() => setShowDialog(true)}>
              Write a Review
            </button>
          </aside>
        </div>
      </main>

      {showDialog && (
        <ReviewDialog
          onClose={() => setShowDialog(false)}
          onSubmit={handleSubmitReview}
        />
      )}

      {editReview && (
        <ReviewDialog
          onClose={() => setEditReview(null)}
          onSubmit={handleSaveEdit}
          initial={{ rating: editReview.rating, body: editReview.body }}
        />
      )}
    </div>
  )
}

export default ApartmentDetail
