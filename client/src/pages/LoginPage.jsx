import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { mergeGuestList } = useReadingList()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'We could not sign you in with those details.')
      if (!payload.accessToken) throw new Error('The server did not return an access token.')
      localStorage.setItem('accessToken', payload.accessToken)
      mergeGuestList()
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (submitError) {
      setError(submitError.message || 'Unable to reach the library account service.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-image" role="img" aria-label="Books in a sunlit reading room">
        <div className="auth-image__caption"><span>MAKE ROOM FOR A STORY</span><strong>A quieter kind<br />of connection.</strong></div>
      </div>
      <div className="auth-panel">
        <p className="eyebrow eyebrow--green">Welcome back</p>
        <h1>Sign in to Stacks</h1>
        <p className="auth-intro">Your reading list and favorite corners are waiting.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" value={form.password} onChange={updateField} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--dark auth-submit" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
        </form>
        <p className="auth-switch">New to the library? <Link to="/register">Create an account</Link></p>
      </div>
    </section>
  )
}

export default LoginPage