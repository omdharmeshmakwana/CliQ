import { useState, FormEvent } from 'react'

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle')
  const [msg, setMsg] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('err')
      setMsg('Please enter a valid email.')
      return
    }
    setStatus('loading')
    setMsg('')
    setTimeout(() => {
      setStatus('ok')
      setMsg("You're on the list. We'll be in touch.")
      setEmail('')
    }, 900)
  }

  return (
    <div>
      <form className="waitlist" onSubmit={onSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          aria-label="Email"
        />
        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Join waitlist'}
        </button>
      </form>
      <div
        className="waitlist-status"
        style={{ color: status === 'err' ? '#ff8b8b' : status === 'ok' ? '#7fffa9' : undefined }}
      >
        {msg}
      </div>
    </div>
  )
}
