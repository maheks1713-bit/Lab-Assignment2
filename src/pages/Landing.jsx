import { Link } from 'react-router-dom'
import '../styles/Landing.css'

function Landing() {
  return (
    <div className="landing">
      <header className="landing-header">
        <span className="landing-logo">TenantTrails</span>
        <div className="landing-header-links">
          <Link to="/login" className="btn-outline">Sign In</Link>
          <Link to="/signup" className="btn-primary">Get Started</Link>
        </div>
      </header>

      <main className="landing-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            See what past tenants<br />had to say, before you sign.
          </h1>
          <p className="hero-subtitle">
            TenantTrails collects honest reviews from real Halifax renters so you can
            find your next apartment with confidence.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn-primary btn-large">Browse Apartments</Link>
            <Link to="/login" className="btn-ghost btn-large">Sign In</Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-number">5</span>
            <span className="stat-label">Apartments</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">13</span>
            <span className="stat-label">Reviews</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">4</span>
            <span className="stat-label">Neighbourhoods</span>
          </div>
        </div>
      </main>

      <section className="landing-features">
        <div className="feature">
          <div className="feature-icon">&#9733;</div>
          <h3>Honest Ratings</h3>
          <p>Real reviews from verified Halifax tenants — no paid placements.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">&#128269;</div>
          <h3>Search &amp; Filter</h3>
          <p>Find apartments by neighbourhood, rating, or keyword in seconds.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">&#128205;</div>
          <h3>Halifax Focus</h3>
          <p>Built specifically for the Halifax rental market — local knowledge, local trust.</p>
        </div>
      </section>
    </div>
  )
}

export default Landing
