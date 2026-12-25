import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import GlowCursor from './components/GlowCursor.jsx'
import BackgroundMusic from './components/BackgroundMusic.jsx'
import { Loader, Nav, Hero, About, Tools, Works, Services, Contact, Footer } from './sections.jsx'

// The light follows the pointer on mouse-driven devices only; touch screens skip it.
const hasFinePointer = () => window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false

export default function App() {
  // The intro plays once per browser session, so navigating back never replays it.
  const [ready, setReady] = useState(() => {
    try { return sessionStorage.getItem('mm-intro') === '1' } catch { return false }
  })
  const [glow] = useState(hasFinePointer)

  const finishIntro = () => {
    try { sessionStorage.setItem('mm-intro', '1') } catch { /* storage unavailable */ }
    setReady(true)
  }

  return (
    <>
      {/* Mounted from the start so the page content is always in the HTML for search engines. */}
      <BackgroundMusic src="/sounds/background.mp3" volume={0.35} fadeSeconds={4} />
      <div className="grain" aria-hidden="true" />

      {/* Full-viewport light layer: it listens to the whole window and ignores clicks. */}
      <GlowCursor
        className="site-cursor"
        enabled={glow}
        color="#f4f2ee"
        secondaryColor="#6f6f6f"
        intensity={0.9}
        trailWidth={2}
        linger={1.2}
        glow={0.8}
        hotspot={0.6}
        quality="medium"
        theme="dark"
        style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none' }}
      />

      <Nav />
      <main>
        <Hero />
        <About />
        <Tools />
        <Works />
        <Services />
        <Contact />
      </main>
      <Footer />

      {/* The intro covers the page, then fades out to reveal it. */}
      <AnimatePresence>{!ready && <Loader key="loader" onDone={finishIntro} />}</AnimatePresence>
    </>
  )
}