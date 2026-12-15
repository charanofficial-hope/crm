import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import api, { isApiError } from '../api.js'
import { useAuth } from '../Context/authContext.js'

function Login() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { storeToken } = useAuth()
  const success = location.state?.registrationComplete
    ? 'Registration successful. Please log in.'
    : ''

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    try {
      const { data } = await api.post('/users/login', {
        email: formData.get('email').trim(),
        password: formData.get('password'),
      })
      storeToken(data.token, data.user?.name)
      navigate('/contacts')
    } catch (requestError) {
      setError(
        isApiError(requestError)
          ? requestError.response?.data?.message || 'Unable to log in. Please try again.'
          : 'Unable to log in. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="page login-page auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <p className="auth-eyebrow">PERSONAL CONTACT MANAGER</p>
        <h1 id="login-title">Welcome back</h1>
        <p className="auth-description">Log in to continue to your contacts.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {success && <p role="status">{success}</p>}
          {error && <p role="alert">{error}</p>}
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <div className="auth-actions">
            <button className="auth-primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </button>
            <Link className="auth-secondary-button" to="/register">Register</Link>
          </div>
        </form>
      </section>
    </main>
  )
}

export default Login