import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { profile, disciplines, tools, works, services, loopIcons } from './data.js'
import IconLoop from './components/IconLoop.jsx'
import ScrollStack, { ScrollStackItem } from './components/ScrollStack.jsx'
import ProfileCard from './components/ProfileCard.jsx'

const ease = [0.2, 0.7, 0.1, 1]
const sections = ['home', 'about', 'services', 'works', 'contact']

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
)

export function Reveal({ children, delay = 0, className }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Loader({ onDone }) {
  const [value, setValue] = useState(0)
  const [done, setDone] = useState(false)
  const leaving = useRef(false)

  // Runs the exit once, whether a click or the automatic timer triggers it.
  const leave = () => {
    if (leaving.current) return
    leaving.current = true
    onDone()
  }

  useEffect(() => {
    let frame
    let autoLeave
    const start = performance.now()
    const duration = 1600
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(p * 100))
      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setDone(true)
        autoLeave = setTimeout(leave, 7000)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(autoLeave)
    }
  }, [])

  return (
    <motion.div
      className={`loader${done ? ' is-ready' : ''}`}
      role="status"
      aria-live="polite"
      tabIndex={done ? 0 : -1}
      onClick={() => done && leave()}
      onKeyDown={(e) => {
        if (done && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          leave()
        }
      }}
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', filter: 'blur(10px)', opacity: 0 }}
      transition={{ duration: 1.3, ease }}
    >
      <div className="loader-mark">
        <motion.span
          className="display"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          MM
        </motion.span>
        <AnimatePresence>
          {done && (
            <motion.div
              key="tagline"
              className="loader-cta"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="serif">Put your headphones on. Click anywhere to begin.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="loader-foot">
        <span className="mono">{profile.name}</span>
        <span className="mono" aria-label={`Loading ${value} percent`}>{String(value).padStart(3, '0')}%</span>
      </div>
      <div className="bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${value / 100})` }} />
      </div>
    </motion.div>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const y = window.scrollY + window.innerHeight * 0.35
      let current = 'home'
      sections.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    ['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['works', 'Works'], ['contact', 'Contact'],
  ]

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="nav-logo" aria-label="Mithun Minsara, back to top" onClick={(e) => { e.preventDefault(); go('home') }}>MM</a>
          <nav className="nav-links" aria-label="Primary">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'is-active' : ''}
                aria-current={active === id ? 'true' : undefined}
                onClick={(e) => { e.preventDefault(); go(id) }}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map(([id, label], i) => (
              <motion.button
                key={id}
                className="display"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i + 0.1, duration: 0.6, ease }}
                onClick={() => go(id)}
              >
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Hero() {

  const line = (text, delay) => (
    <span className="mask">
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  )

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <motion.p
          className="hero-status mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="pulse" aria-hidden="true" />
          AVAILABLE FOR SELECT PROJECTS
        </motion.p>
                <h1 className="display hero-title">
          {line('Mithun', 0.3)}{' '}
          {line('Minsara', 0.45)}
        </h1>
        <div className="hero-foot">
          <div>
            <p className="serif hero-role">Designer. Editor. Developer.</p>
            <p className="hero-intro">I transform ideas into meaningful visual experiences through design, motion, and code.</p>
          </div>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#works">Explore my work</a>
            <a className="btn btn-ghost" href="#contact">Let's talk</a>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-cue mono">Scroll</a>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal><h2 className="display section-title">A little about me.</h2></Reveal>
        <div className="about-body">
          <Reveal>
            <ProfileCard
              name={profile.name}
              title="Designer, editor and developer"
              handle="mithunminsara"
              status="Available"
              statusColor="#f4f2ee"
              contactText="Contact"
              avatarUrl="/images/portrait.png"
              holo={0.8}
              glare={0.6}
              tiltStrength={12}
              theme="dark"
              backdropColor="#0b0b0b"
              onContactClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            />
          </Reveal>
          <div>
            <Reveal>
              <p className="serif lead">
                I'm Mithun Minsara, a multidisciplinary creative passionate about bringing ideas to life through visual storytelling, digital experiences, and technology.
              </p>
            </Reveal>
            <ul className="disciplines">
              {disciplines.map((d) => (
                <li key={d.title}>
                  <h3 className="display">{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
            <div className="stats">
              <div>
                <span className="display stat">{profile.yearsExperience}+</span>
                <span className="mono">Years of experience</span>
              </div>
              <div>
                <span className="display stat">{profile.projectsCompleted}+</span>
                <span className="mono">Projects completed</span>
              </div>
            </div>
            <p className="mono about-meta">Interests: {profile.interests}</p>
            <a className="btn btn-ghost" href={profile.cv} download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
export function Tools() {
  return (
    <section id="tools" className="section">
      <div className="container">
        <Reveal><h2 className="display section-title">Tools of my craft.</h2></Reveal>
      
        <div className="tool-groups">
          {tools.map((group) => (
            <Reveal key={group.category} className="tool-group">
              <h3 className="mono">{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name} className="tool">
                    <span className="monogram" aria-hidden="true">
                      {item.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}
                    </span>
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const categories = [
  { key: 'Graphic Design', title: 'Graphic design' },
  { key: 'Video Editing', title: 'Video editing' },
  { key: 'Web Development', title: 'Web development' },
]

export function Works() {
  const [open, setOpen] = useState(null)
  return (
    <section id="works" className="section">
      <div className="container">
        <Reveal><h2 className="display section-title">Selected works.</h2></Reveal>
        <Reveal><p className="serif subtitle">A collection of ideas turned into visual experiences.</p></Reveal>
        {categories.map((cat) => {
          const items = works.filter((w) => w.category === cat.key)
          return (
            <div key={cat.key} className="work-category">
              <Reveal><h3 className="display work-category__title">{cat.title}</h3></Reveal>
              <ScrollStack useWindowScroll itemDistance={60} itemStackDistance={24} stackPosition="18%" holdDistance={120}>
                {items.map((w) => {
                  const content = (
                    <>
                      <img
                        className="work-card__img"
                        src={w.image || `https://picsum.photos/seed/${w.id}/1200/800`}
                        alt={w.title}
                        loading="lazy"
                        draggable="false"
                      />
                      <div className="work-card__body">
                        <p className="mono">{w.category}</p>
                        <h4 className="display work-card__title">{w.title}</h4>
                        <p className="work-card__text">{w.description}</p>
                        <p className="mono">{w.tools.join(', ')}</p>
                        {w.url && <span className="work-card__link">Visit site</span>}
                      </div>
                    </>
                  )
                  return (
                    <ScrollStackItem key={w.id} itemClassName="work-card">
                      {w.url ? (
                        <a className="work-card__hit" href={w.url} target="_blank" rel="noreferrer">{content}</a>
                      ) : (
                        <button type="button" className="work-card__hit" onClick={() => setOpen(w)} aria-label={`Open ${w.title}`}>
                          {content}
                        </button>
                      )}
                    </ScrollStackItem>
                  )
                })}
              </ScrollStack>
            </div>
          )
        })}
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const poster = project.image || `https://picsum.photos/seed/${project.id}/1200/800`

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        {project.embed ? (
          <iframe
            className="modal-media"
            src={project.embed}
            title={project.title}
            allow="fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : project.video ? (
          <video className="modal-media" src={project.video} poster={poster} controls playsInline />
        ) : (
          <img className="modal-media" src={project.full || poster} alt={project.title} />
        )}
        <p className="mono">{project.category}</p>
        <h3 className="display modal-title">{project.title}</h3>
        <p>{project.description}</p>
        <p className="mono">Tools: {project.tools.join(', ')}</p>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal><h2 className="display section-title">What I can create for you.</h2></Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <article className="service">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <span className="service-arrow"><Arrow /></span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const projectTypes = ['Graphic Design', 'Video Editing', 'Web Development', 'Other']
const initialForm = { name: '', email: '', type: 'Graphic Design', budget: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Field({ label, error, full, children }) {
  return (
    <label className={`field ${full ? 'full' : ''}`}>
      <span className="mono">{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  )
}

export function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!emailPattern.test(form.email)) e.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) e.message = 'Tell me a little more (10+ characters).'
    return e
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    // Public EmailJS keys are meant for the browser; keep them in a local .env file.
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const key = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!service || !template || !key) {
      setStatus({ state: 'error', message: 'The contact form is not connected yet. Add your EmailJS keys to a .env file.' })
      return
    }

    setStatus({ state: 'loading', message: '' })
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: service,
          template_id: template,
          user_id: key,
          template_params: {
            from_name: form.name,
            reply_to: form.email,
            project_type: form.type,
            budget: form.budget || 'Not specified',
            message: form.message,
          },
        }),
      })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      setForm(initialForm)
      setStatus({ state: 'success', message: 'Thanks, your message is on its way. I will reply soon.' })
    } catch {
      setStatus({ state: 'error', message: 'Something went wrong sending your message. Please try again or email me directly.' })
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal><h2 className="display section-title">Have a project in mind?</h2></Reveal>
        <Reveal><p className="serif subtitle">Have an idea, a project, or simply want to connect? Let's create something meaningful together.</p></Reveal>
        <div className="contact-grid">
          <form className="form" onSubmit={submit} noValidate>
            <Field label="Full name" error={errors.name}>
              <input name="name" value={form.name} onChange={update} autoComplete="name" />
            </Field>
            <Field label="Email address" error={errors.email}>
              <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" />
            </Field>
            <Field label="Project type">
              <select name="type" value={form.type} onChange={update}>
                {projectTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Budget (optional)">
              <input name="budget" value={form.budget} onChange={update} placeholder="e.g. LKR 5,000- LKR 100,000" />
            </Field>
            <Field label="Message" error={errors.message} full>
              <textarea name="message" rows={5} value={form.message} onChange={update} />
            </Field>
            <button className="btn btn-primary" type="submit" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className={`form-status ${status.state}`}>{status.message}</p>
          </form>

          <aside className="contact-side">
            <a href={`mailto:${profile.email}`} className="display email">{profile.email}</a>
            <ul className="socials">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="wordmark display">MITHUN MINSARA</div>
        <p className="mono">Designed &amp; developed by Mithun Minsara.</p>
        <p className="mono status"><span className="pulse" aria-hidden="true" /> Open for projects</p>
        <ul className="footer-links">
          {profile.socials.map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
          ))}
        </ul>
        <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="mono to-top">Back to top</a>
      </div>
    </footer>
  )
}
