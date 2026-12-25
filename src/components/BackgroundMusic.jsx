import { useEffect, useRef, useState } from 'react'

// Loops a track, fades it in after the first visitor interaction (browsers block
// autoplay with sound), and shows a small on/off button.
export default function BackgroundMusic({ src, volume = 0.35, fadeSeconds = 4 }) {
  const audioRef = useRef(null)
  const timerRef = useRef(null)
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem('bg-music') !== 'off' } catch { return true }
  })
  const onRef = useRef(on)

  useEffect(() => {
    onRef.current = on
  }, [on])

  const fadeTo = (target, seconds) => {
    const audio = audioRef.current
    if (!audio) return
    clearInterval(timerRef.current)
    const start = audio.volume
    const steps = Math.max(1, Math.round(seconds * 30))
    let step = 0
    timerRef.current = setInterval(() => {
      step += 1
      audio.volume = Math.min(1, Math.max(0, start + (target - start) * (step / steps)))
      if (step >= steps) {
        clearInterval(timerRef.current)
        if (target === 0) audio.pause()
      }
    }, 33)
  }

  const startPlayback = () => {
    const audio = audioRef.current
    if (!audio || !onRef.current || !audio.paused) return
    audio.volume = 0
    audio.play()
      .then(() => fadeTo(volume, fadeSeconds))
      .catch(() => {}) // still blocked: the next interaction will try again
  }

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'auto'
    audioRef.current = audio

    startPlayback()
    const events = ['pointerdown', 'keydown', 'touchstart', 'wheel']
    events.forEach((e) => window.addEventListener(e, startPlayback, { passive: true }))

    return () => {
      events.forEach((e) => window.removeEventListener(e, startPlayback))
      clearInterval(timerRef.current)
      audio.pause()
      audio.src = ''
    }
  }, [src])

  const toggle = () => {
    const next = !on
    setOn(next)
    try { localStorage.setItem('bg-music', next ? 'on' : 'off') } catch { /* storage unavailable */ }
    const audio = audioRef.current
    if (!audio) return
    if (next) {
      audio.play()
        .then(() => fadeTo(volume, fadeSeconds))
        .catch(() => {})
    } else {
      fadeTo(0, 1.2)
    }
  }

  return (
    <button
      type="button"
      className="music-toggle"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Turn background music off' : 'Turn background music on'}
    >
      {on ? 'Music on' : 'Music off'}
    </button>
  )
}