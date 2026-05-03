import { useEffect, useState } from 'react'

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number }

function diff(target: number): TimeLeft {
  const now = Date.now()
  const ms = Math.max(0, target - now)
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  }
}

export default function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime()
  const [t, setT] = useState<TimeLeft>(() => diff(targetMs))

  useEffect(() => {
    const id = setInterval(() => setT(diff(targetMs)), 1000)
    return () => clearInterval(id)
  }, [targetMs])

  return (
    <div className="countdown" aria-label="Countdown to launch">
      <Cell value={t.days} label="Days" />
      <span className="countdown-sep">:</span>
      <Cell value={t.hours} label="Hours" />
      <span className="countdown-sep">:</span>
      <Cell value={t.minutes} label="Minutes" />
      <span className="countdown-sep">:</span>
      <Cell value={t.seconds} label="Seconds" />
    </div>
  )
}

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="countdown-cell">
      <span className="countdown-num">{String(value).padStart(2, '0')}</span>
      <span className="countdown-label">{label}</span>
    </div>
  )
}
