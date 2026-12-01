import { useEffect, useState } from 'react'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' })
  const [spaces, setSpaces] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [today] = useState(() => {
    const now = new Date()
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    return localDate.toISOString().slice(0, 10)
  })

  useEffect(() => {
    const controller = new AbortController()
    async function loadSpaces() {
      setLoading(true)
      try {
        const response = await fetch(`${apiUrl}/bookings/spaces`, { signal: controller.signal })
        if (!response.ok) throw new Error('Available spaces could not be loaded.')
        const payload = await response.json()
        setSpaces(Array.isArray(payload) ? payload : payload.data || [])
      } catch (loadError) {
        if (loadError.name !== 'AbortError') setError(loadError.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadSpaces()
    return () => controller.abort()
  }, [])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setMessage('')
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (form.endTime <= form.startTime) {
      setError('Choose an end time later than your start time.')
      return
    }
    setSubmitting(true)
    setMessage('')
    setError('')
    try {
      const response = await fetch(`${apiUrl}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: JSON.stringify(form),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(Array.isArray(payload.message) ? payload.message.join(', ') : payload.message || 'The space request could not be submitted.')
      setMessage(`${payload.space?.name || 'Space'} booked for ${form.date}, ${form.startTime} to ${form.endTime}.`)
    } catch (submitError) {
      setError(submitError.message || 'Unable to reach the booking service.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="workflow-page booking-page">
      <div className="workflow-heading">
        <p className="eyebrow eyebrow--green">Make a little room</p>
        <h1>Book a library space</h1>
        <p>Choose a spot and a time for your next focused hour.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Space<select name="spaceId" value={form.spaceId} onChange={updateField} required disabled={loading || spaces.length === 0}><option value="" disabled>{loading ? 'Loading spaces…' : spaces.length ? 'Select a space' : 'No spaces available'}</option>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name}</option>)}</select></label>
        <label>Date<input name="date" type="date" min={today} value={form.date} onChange={updateField} required /></label>
        <div className="booking-form__times">
          <label>Start time<input name="startTime" type="time" value={form.startTime} onChange={updateField} required /></label>
          <label>End time<input name="endTime" type="time" value={form.endTime} onChange={updateField} required /></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="button button--dark booking-submit" type="submit" disabled={submitting || loading || spaces.length === 0}>{submitting ? 'Submitting…' : 'Request this space'}</button>
      </form>
    </section>
  )
}

export default SpaceBookingPage