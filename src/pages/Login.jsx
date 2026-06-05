import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { demoUser } from '../data/mockData'
import '../styles/Auth.css'

export function validate(email, password) {
  const e = {}
  if (!email.includes('@')) e.email = 'Please enter a valid email address.'
  if (password.length < 6) e.password = 'Password must be at least 6 characters.'
  return e
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const { setUser } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const e = validate(email, password)
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }

    if (email === demoUser.email && password === demoUser.password) {
      setUser({ name: demoUser.name, email: demoUser.email })
      navigate('/dashboard')
      return
    }

    setErrors({ form: 'Invalid email or password. Try the demo credentials below.' })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">TenantTrails</h1>
        <p className="auth-tagline">See what past tenants had to say, before you sign.</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.form && <div className="error-banner">{errors.form}</div>}

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="alex@dal.ca"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-submit">Sign In</button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/signup">Create one</Link>
        </p>

        <div className="demo-hint">
          Demo: <strong>alex@dal.ca</strong> / <strong>password123</strong>
        </div>
      </div>
    </div>
  )
}

export default Login
