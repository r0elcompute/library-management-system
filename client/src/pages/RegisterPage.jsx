import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/useReadingList.js'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function RegisterPage() {
  const navigate = useNavigate()
  const { mergeGuestList } = useReadingList()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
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
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'We could not create your account.')
      if (!payload.accessToken) throw new Error('The server did not return an access token.')
      localStorage.setItem('accessToken', payload.accessToken)
      mergeGuestList()
      navigate('/', { replace: true })
    } catch (submitError) {
      setError(submitError.message || 'Unable to reach the library account service.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-image auth-image--register" role="img" aria-label="A close view of books arranged on a shelf">
        <div className="auth-image__caption"><span>A LIBRARY OF YOUR OWN</span><strong>Every good read<br />starts somewhere.</strong></div>
      </div>
      <div className="auth-panel">
        <p className="eyebrow eyebrow--green">Join the library</p>
        <h1>Create your account</h1>
        <p className="auth-intro">Save books for later and make your next visit yours.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Full name<input name="name" type="text" autoComplete="name" value={form.name} onChange={updateField} required maxLength={120} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required /></label>
          <label>Password<input name="password" type="password" autoComplete="new-password" value={form.password} onChange={updateField} required minLength={8} maxLength={72} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--dark auth-submit" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </section>
  )
}

export default RegisterPage