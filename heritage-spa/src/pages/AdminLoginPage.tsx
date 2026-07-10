import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, clearToken, setToken } from '../api/client'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Admin Login · Dujiangyan Heritage'
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.login(username, password)
      if (res.role !== 'ADMIN') {
        setError('Admin role required for this panel.')
        return
      }
      setToken(res.token)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-site portal-site heritage-paper min-h-screen font-en text-ink">
      <div className="admin-login-layout">
        <motion.aside
          className="admin-login-hero"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="admin-login-hero-bg" aria-hidden />
          <div className="admin-login-hero-content">
            <span className="admin-login-badge">Heritage CMS</span>
            <h1 className="admin-login-hero-title">Dujiangyan Lab</h1>
            <p className="admin-login-hero-body">
              Manage heritage sections, gallery images, and timeline events — synced live to the public portal via
              Spring Boot.
            </p>
            <ul className="admin-login-features">
              <li>Heritage sections & news</li>
              <li>Gallery spotlight</li>
              <li>Timeline milestones</li>
            </ul>
          </div>
        </motion.aside>

        <motion.div
          className="admin-login-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portal-card admin-login-card">
            <div className="admin-login-card-head">
              <span className="portal-news-tag">Admin</span>
              <h2 className="admin-login-title">Sign in</h2>
              <p className="admin-login-desc">Use your administrator credentials to access the dashboard.</p>
            </div>

            <form className="admin-form" onSubmit={onSubmit}>
              <label className="admin-field">
                <span className="admin-field-label">Username</span>
                <input
                  className="admin-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  placeholder="admin"
                />
              </label>
              <label className="admin-field">
                <span className="admin-field-label">Password</span>
                <input
                  type="password"
                  className="admin-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="••••••••"
                />
              </label>

              {error ? (
                <p className="admin-error" role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" disabled={loading} className="admin-btn admin-btn-primary admin-btn-block">
                {loading ? 'Signing in…' : 'Sign in to dashboard'}
              </button>
            </form>

            <p className="admin-login-hint">
              Demo: <code>admin</code> / <code>admin123</code>
            </p>

            <p className="admin-login-back">
              <Link to="/en" className="admin-text-link">
                ← Back to public site
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function AdminLogoutButton() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      className="admin-btn admin-btn-secondary"
      onClick={() => {
        clearToken()
        navigate('/admin/login')
      }}
    >
      Log out
    </button>
  )
}
