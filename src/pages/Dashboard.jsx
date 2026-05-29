import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { apartments } from '../data/mockData'
import '../styles/Dashboard.css'

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={star <= Math.round(rating) ? 'star filled' : 'star'}
        >
          &#9733;
        </span>
      ))}
    </div>
  )
}

function ApartmentCard({ apt }) {
  return (
    <div className="apt-card">
      <div className="apt-card-image">
        <img src={apt.image} alt={apt.name} />
        <div className="apt-rating-badge">
          <span className="badge-star">&#9733;</span>
          {apt.rating.toFixed(1)}
        </div>
      </div>
      <div className="apt-card-body">
        <h3 className="apt-name">{apt.name}</h3>
        <p className="apt-address">
          <span className="pin">&#128205;</span>
          {apt.address} &middot; {apt.neighbourhood}
        </p>
        {apt.tags.length > 0 ? (
          <div className="apt-tags">
            {apt.tags.map(tag => (
              <span key={tag} className="apt-tag">{tag}</span>
            ))}
          </div>
        ) : (
          <div className="apt-tags">
            <span className="apt-tag no-summary">No AI summary yet</span>
          </div>
        )}
        <div className="apt-footer">
          <span className="apt-reviews">{apt.reviewCount} {apt.reviewCount === 1 ? 'review' : 'reviews'}</span>
          <StarRating rating={apt.rating} />
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [neighbourhood, setNeighbourhood] = useState('All Neighbourhoods')
  const [sortBy, setSortBy] = useState('Highest Rated')
  const [menuOpen, setMenuOpen] = useState(false)

  const neighbourhoods = ['All Neighbourhoods', ...new Set(apartments.map(a => a.neighbourhood))]

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const filtered = apartments
    .filter(a => {
      const q = search.toLowerCase()
      const matchSearch = a.name.toLowerCase().includes(q) ||
        a.address.toLowerCase().includes(q) ||
        a.neighbourhood.toLowerCase().includes(q)
      const matchNeighbourhood = neighbourhood === 'All Neighbourhoods' || a.neighbourhood === neighbourhood
      return matchSearch && matchNeighbourhood
    })
    .sort((a, b) => {
      if (sortBy === 'Highest Rated') return b.rating - a.rating
      if (sortBy === 'Lowest Rated') return a.rating - b.rating
      if (sortBy === 'Most Reviews') return b.reviewCount - a.reviewCount
      return 0
    })

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  return (
    <div className="dashboard">
      <nav className="navbar">
        <span className="nav-logo">TenantTrails</span>

        <div className="nav-search">
          <span className="search-icon">&#128269;</span>
          <input
            type="text"
            placeholder="Search apartments by address or neighbourhood..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="nav-user">
          <div className="user-avatar">{initials}</div>
          <span className="user-name">{user?.name}</span>
          <button className="btn-signout" onClick={handleLogout}>Sign out</button>
        </div>

        <button className="nav-menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>&#9776;</button>
        {menuOpen && (
          <div className="nav-mobile-menu">
            <span>{user?.name}</span>
            <button onClick={handleLogout}>Sign out</button>
          </div>
        )}
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-header">
          <h1>Apartments in Halifax</h1>
          <p>Honest reviews from real tenants. Read before you rent.</p>
        </div>

        <div className="dashboard-stats">
          <span className="stat-pill">{apartments.length} apartments</span>
          <span className="stat-pill">{apartments.reduce((s, a) => s + a.reviewCount, 0)} reviews</span>
          <span className="stat-pill">{new Set(apartments.map(a => a.neighbourhood)).size} neighbourhoods</span>
        </div>

        <div className="dashboard-controls">
          <select
            value={neighbourhood}
            onChange={e => setNeighbourhood(e.target.value)}
          >
            {neighbourhoods.map(n => (
              <option key={n}>{n}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option>Highest Rated</option>
            <option>Lowest Rated</option>
            <option>Most Reviews</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">No apartments match your search.</div>
        ) : (
          <div className="apt-grid">
            {filtered.map(apt => (
              <ApartmentCard key={apt.id} apt={apt} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
