import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { isApiError } from '../api.js'

function Registration() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(form)
    const registration = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      password: formData.get('password'),
      phone: formData.get('phone').trim(),
      company: formData.get('company').trim(),
    }

    try {
      await api.post('/users/register', registration)
      form.reset()
      navigate('/login', {
        replace: true,
        state: { registrationComplete: true },
      })
    } catch (requestError) {
      setError(
        isApiError(requestError)
          ? requestError.response?.data?.message || 'Unable to create your account. Please try again.'
          : 'Unable to create your account. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="page registration-page auth-page">
      <section className="auth-card" aria-labelledby="registration-title">
        <p className="auth-eyebrow">PERSONAL CONTACT MANAGER</p>
        <h1 id="registration-title">Create an account</h1>
        <p className="auth-description">Create your account to keep your contacts organized.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <p role="alert">{error}</p>}
          <label>
            Name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Phone number
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>
          <label>
            Company
            <input type="text" name="company" autoComplete="organization" required />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
            />
          </label>
          <div className="auth-actions">
            <button className="auth-primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Registering...' : 'Register'}
            </button>
            <Link className="auth-secondary-button" to="/login">Log in</Link>
          </div>
        </form>
      </section>
    </main>
  )
}

export default Registration