import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReviews } from '../context/ReviewsContext'
import { apartments } from '../data/mockData'
import StarRating from '../components/StarRating'
import ReviewDialog from '../components/ReviewDialog'
import '../styles/Profile.css'

function Profile() {
  const { user, logout } = useAuth()
  const { reviews, deleteReview, updateReview } = useReviews()
  const navigate = useNavigate()
  const [editReview, setEditReview] = useState(null)

  const userId = user?.id ?? 'alex'
  const myReviews = reviews.filter(r => r.userId === userId)

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  function handleLogout() { logout(); navigate('/login') }

  function getAptName(aptId) {
    return apartments.find(a => a.id === aptId)?.name ?? 'Unknown'
  }

  function handleSaveEdit(data) {
    updateReview(editReview.id, { rating: data.rating, body: data.body })
    setEditReview(null)
  }

  return (
    <div className="profile-page">
      <nav className="navbar">
        <span className="nav-logo">TenantTrails</span>
        <div className="nav-search">
          <span className="search-icon">&#128269;</span>
          <input
            type="text"
            placeholder="Search apartments by address or neighbourhood..."
            readOnly
            onClick={() => navigate('/dashboard')}
          />
        </div>
        <div className="nav-user">
          <div className="user-avatar clickable" onClick={() => navigate('/profile')} title="View profile">
            {initials}
          </div>
          <span className="user-name">{user?.name}</span>
          <button className="btn-signout" onClick={handleLogout}>Sign out</button>
        </div>
      </nav>

      <main className="profile-main">
        <Link to="/dashboard" className="back-link">&#8592; Back to apartments</Link>

        <div className="profile-header-card">
          <div className="profile-avatar-large">{initials}</div>
          <div className="profile-info">
            <h1>{user?.name}</h1>
            <p className="profile-email">{user?.email}</p>
          </div>
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-number">{myReviews.length}</span>
              <span className="profile-stat-label">REVIEWS</span>
            </div>
          </div>
        </div>

        <h2 className="profile-section-title">Your Reviews</h2>

        {myReviews.length === 0 && (
          <p className="no-reviews-text">You have not written any reviews yet. <Link to="/dashboard">Find an apartment</Link> to review.</p>
        )}

        {myReviews.map(r => {
          const aptName = getAptName(r.aptId)
          const preview = r.body.length > 160 ? r.body.slice(0, 160) + '...' : r.body
          return (
            <div key={r.id} className="profile-review-row">
              <div className="profile-review-left">
                <div className="profile-review-apt">{aptName}</div>
                <StarRating rating={r.rating} />
                <p className="profile-review-preview">{preview}</p>
              </div>
              <div className="profile-review-actions">
                <button
                  className="btn-view"
                  onClick={() => navigate(`/apartment/${r.aptId}`)}
                >
                  View
                </button>
                <button
                  className="btn-edit"
                  onClick={() => setEditReview(r)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteReview(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          )
        })}
      </main>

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

export default Profile
