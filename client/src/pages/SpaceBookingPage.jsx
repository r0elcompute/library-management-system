import { useState } from 'react'

const spaces = [
  { id: 'quiet-room', name: 'Quiet study room' },
  { id: 'group-room', name: 'Group study room' },
  { id: 'reading-nook', name: 'Reading nook' },
]

function SpaceBookingPage() {
  const [form, setForm] = useState({ space: '', date: '', startTime: '', endTime: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [today] = useState(() => {
    const now = new Date()
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    return localDate.toISOString().slice(0, 10)
  })

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setMessage('')
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (form.endTime <= form.startTime) {
      setError('Choose an end time later than your start time.')
      return
    }
    const selectedSpace = spaces.find((space) => space.id === form.space)?.name
    setMessage(`${selectedSpace} request noted for ${form.date}, ${form.startTime} to ${form.endTime}. Online reservations are not connected yet, so please confirm with library staff.`)
  }

  return (
    <section className="workflow-page booking-page">
      <div className="workflow-heading">
        <p className="eyebrow eyebrow--green">Make a little room</p>
        <h1>Book a library space</h1>
        <p>Choose a spot and a time for your next focused hour.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Space<select name="space" value={form.space} onChange={updateField} required><option value="" disabled>Select a space</option>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name}</option>)}</select></label>
        <label>Date<input name="date" type="date" min={today} value={form.date} onChange={updateField} required /></label>
        <div className="booking-form__times">
          <label>Start time<input name="startTime" type="time" value={form.startTime} onChange={updateField} required /></label>
          <label>End time<input name="endTime" type="time" value={form.endTime} onChange={updateField} required /></label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button className="button button--dark booking-submit" type="submit">Request this space</button>
      </form>
    </section>
  )
}

export default SpaceBookingPage