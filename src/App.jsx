import { useEffect, useRef, useState } from 'react'
import { profile, stats, experience, projects, skills, education, languages } from './data'

const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const roles = ['websites', 'web applications', 'mobile apps', 'backend & APIs', 'SaaS platforms', 'admin panels']

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- icons ---------- */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const Icon = {
  github: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.3-1.69-1.3-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  download: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
    </svg>
  ),
  pin: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  sun: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  ),
  arrowUp: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M12 19V5m0 0-6 6m6-6 6 6" />
    </svg>
  ),
  arrowDown: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M12 5v14m0 0-6-6m6 6 6-6" />
    </svg>
  ),
  arrowRight: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  ),
}

/* ---------- hooks ---------- */

// Adds .is-visible once the element scrolls into view (one-shot).
function useInView(options = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setVisible(true)
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return [ref, visible]
}

function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, visible] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    const top = () => window.scrollY < 200 && setActive('')
    window.addEventListener('scroll', top, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', top)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return active
}

function useScroll() {
  const [state, setState] = useState({ y: 0, progress: 0 })
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setState({ y: window.scrollY, progress: max > 0 ? window.scrollY / max : 0 })
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return state
}

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      /* storage unavailable */
    }
  }, [dark])
  return [dark, () => setDark((d) => !d)]
}

/* ---------- building blocks ---------- */
const card = 'rounded-2xl border border-stone-200 bg-white/80 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-900/70'

function trackSpotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-sm text-teal-700 dark:text-teal-400">
          {eyebrow}
          <span className="h-px w-12 bg-gradient-to-r from-teal-600/60 to-transparent dark:from-teal-400/60" />
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-white">{title}</h2>
      </Reveal>
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-xs text-stone-600 transition-colors hover:border-teal-600/40 hover:text-teal-700 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-400 dark:hover:border-teal-400/40 dark:hover:text-teal-300">
      {children}
    </span>
  )
}

function ButtonLink({ href, children, primary, className = '', ...rest }) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600'
  const style = primary
    ? 'bg-teal-700 text-white shadow-lg shadow-teal-700/20 hover:bg-teal-800 hover:shadow-teal-700/30 dark:bg-teal-500 dark:text-stone-950 dark:shadow-teal-500/20 dark:hover:bg-teal-400'
    : 'border border-stone-300 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800'
  return (
    <a href={href} className={`${base} ${style} ${className}`} {...rest}>
      {children}
    </a>
  )
}

function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState(prefersReducedMotion() ? words[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800)
    else if (deleting && text === '') {
      setDeleting(false)
      setI((n) => n + 1)
    } else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 80,
      )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return (
    <span className="whitespace-nowrap">
      <span className="text-shine animate-shine font-semibold">{text}</span>
      <span className="ml-0.5 inline-block w-[2px] animate-blink bg-teal-600 align-[-0.15em] dark:bg-teal-400" style={{ height: '1.1em' }} />
    </span>
  )
}

function CountUp({ value }) {
  const [ref, visible] = useInView({ threshold: 0.6 })
  const target = parseFloat(value)
  const decimals = (value.split('.')[1] || '').replace(/\D/g, '').length
  const suffix = value.replace(/[\d.]/g, '')
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!visible) return
    if (prefersReducedMotion()) return setN(target)
    let raf
    const start = performance.now()
    const dur = 1400
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur)
      setN(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, target])

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* ---------- header ---------- */
function Header() {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const { y, progress } = useScroll()
  const active = useActiveSection(nav.map((n) => n.id))
  const scrolled = y > 8

  useEffect(() => {
    const close = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-stone-200/80 bg-stone-50/80 backdrop-blur-lg dark:border-stone-800/80 dark:bg-stone-950/80'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2 font-semibold tracking-tight text-stone-900 dark:text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-700 text-xs font-bold text-white transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 dark:bg-teal-500 dark:text-stone-950">
            OK
          </span>
          <span className="hidden min-[340px]:inline">Oğulcan Kırtay</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                active === n.id ? 'text-stone-900 dark:text-white' : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'
              }`}
            >
              {n.label}
              <span
                className={`absolute inset-x-3 -bottom-px h-0.5 origin-left rounded-full bg-teal-600 transition-transform duration-300 dark:bg-teal-400 ${
                  active === n.id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-md text-stone-600 hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            <Icon.sun className={`absolute h-5 w-5 transition duration-500 ${dark ? 'rotate-0 opacity-100' : '-rotate-90 scale-50 opacity-0'}`} />
            <Icon.moon className={`absolute h-5 w-5 transition duration-500 ${dark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 opacity-100'}`} />
          </button>
          <a
            href={profile.cv}
            download
            className="ml-1 hidden rounded-md bg-teal-700 px-3 py-1.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-teal-800 sm:inline-block dark:bg-teal-500 dark:text-stone-950 dark:hover:bg-teal-400"
          >
            Download CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-md text-stone-700 hover:bg-stone-200/60 md:hidden dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-5 rounded bg-current transition duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <nav className="overflow-hidden">
          <div className="border-t border-stone-200 px-4 pt-2 pb-5 dark:border-stone-800">
            {nav.map((n, idx) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${idx * 40}ms` : '0ms' }}
                className={`flex items-center justify-between border-b border-stone-200/70 py-3.5 text-lg transition duration-300 dark:border-stone-800/70 ${
                  open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                } ${active === n.id ? 'font-medium text-teal-700 dark:text-teal-400' : 'text-stone-700 dark:text-stone-300'}`}
              >
                {n.label}
                <Icon.arrowRight className="h-4 w-4 opacity-40" />
              </a>
            ))}
            <ButtonLink href={profile.cv} download primary className="mt-5 w-full">
              <Icon.download className="h-4 w-4" /> Download CV
            </ButtonLink>
          </div>
        </nav>
      </div>

      {/* scroll progress */}
      <div
        className="absolute bottom-0 left-0 h-0.5 origin-left bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
      />
    </header>
  )
}

/* ---------- sections ---------- */
function Hero() {
  const stagger = (n) => ({ animationDelay: `${120 + n * 110}ms` })
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* animated background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] animate-blob rounded-full bg-teal-400/25 blur-3xl dark:bg-teal-500/15" />
        <div
          className="absolute top-1/3 -right-32 h-[26rem] w-[26rem] animate-blob rounded-full bg-cyan-300/25 blur-3xl dark:bg-cyan-500/10"
          style={{ animationDelay: '-6s' }}
        />
        <div
          className="absolute -bottom-32 left-1/3 h-[22rem] w-[22rem] animate-blob rounded-full bg-emerald-300/20 blur-3xl dark:bg-emerald-500/10"
          style={{ animationDelay: '-12s' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-stone-300)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] dark:bg-[radial-gradient(circle_at_1px_1px,var(--color-stone-800)_1px,transparent_0)]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <p
          className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-teal-200 bg-teal-50/80 px-3 py-1 text-xs font-medium text-teal-800 backdrop-blur dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-300"
          style={stagger(0)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
          </span>
          {profile.title} at Quick Order
        </p>

        <h1
          className="mt-6 animate-fade-up text-[2.75rem] leading-[1.05] font-bold tracking-tight text-stone-900 min-[400px]:text-5xl sm:text-7xl dark:text-white"
          style={stagger(1)}
        >
          Hi, I'm <span className="text-shine animate-shine">{profile.name.split(' ')[0]}</span>
          <span className="block">{profile.name.split(' ').slice(1).join(' ')}.</span>
        </h1>

        <p className="mt-6 animate-fade-up text-xl text-stone-700 sm:text-2xl dark:text-stone-300" style={stagger(2)}>
          I build <Typewriter words={roles} />
        </p>

        <p className="mt-4 max-w-2xl animate-fade-up text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400" style={stagger(3)}>
          {profile.tagline}
        </p>

        <div className="mt-8 flex animate-fade-up flex-col gap-3 min-[420px]:flex-row" style={stagger(4)}>
          <ButtonLink href="#contact" primary>
            <Icon.mail className="h-4 w-4" /> Get in touch
            <Icon.arrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href={profile.cv} download>
            <Icon.download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> Download CV
          </ButtonLink>
        </div>

        <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-3 text-stone-500 dark:text-stone-400" style={stagger(5)}>
          {[
            { href: profile.github, label: 'GitHub', I: Icon.github },
            { href: profile.linkedin, label: 'LinkedIn', I: Icon.linkedin },
          ].map(({ href, label, I }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white/70 transition duration-300 hover:-translate-y-1 hover:border-teal-600/50 hover:text-teal-700 dark:border-stone-800 dark:bg-stone-900/70 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
            >
              <I className="h-[18px] w-[18px]" />
            </a>
          ))}
          <span className="inline-flex items-center gap-1.5 text-sm">
            <Icon.pin className="h-4 w-4" /> {profile.location}
          </span>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-fade-up text-stone-400 hover:text-teal-600 sm:block"
        style={stagger(7)}
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-current pt-2">
          <span className="h-2 w-1 animate-bounce-soft rounded-full bg-current" />
        </span>
      </a>
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="01 / about" title="Backend engineer with a banking background">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-12">
        <div className="space-y-5 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
          {profile.about.map((p, i) => (
            <Reveal as="p" key={p.slice(0, 24)} delay={i * 100}>
              {p}
            </Reveal>
          ))}
        </div>
        <dl className="grid grid-cols-3 gap-3 self-start md:w-56 md:grid-cols-1">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={150 + i * 120}
              onMouseMove={trackSpotlight}
              className={`${card} spotlight rounded-xl p-3 transition hover:-translate-y-1 hover:border-teal-600/40 sm:p-4 dark:hover:border-teal-400/40`}
            >
              <dd className="text-2xl font-semibold text-stone-900 tabular-nums sm:text-3xl dark:text-white">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-1 text-[11px] leading-snug text-stone-500 sm:text-xs dark:text-stone-400">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function Experience() {
  const [lineRef, lineVisible] = useInView({ threshold: 0.05 })
  return (
    <Section id="experience" eyebrow="02 / experience" title="Where I've worked">
      <ol ref={lineRef} className="relative space-y-12 pl-6 sm:pl-8">
        {/* timeline line that draws itself */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-px bg-stone-200 dark:bg-stone-800" />
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-teal-600 via-teal-600/60 to-transparent transition-transform duration-[1600ms] ease-out dark:from-teal-400 dark:via-teal-400/60"
          style={{ transform: `scaleY(${lineVisible ? 1 : 0})` }}
        />
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 150} className="relative">
            <span className="absolute top-2 -left-[30px] flex h-3 w-3 sm:-left-[38px]">
              {i === 0 && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-50" />}
              <span className="relative h-3 w-3 rounded-full border-2 border-teal-700 bg-stone-50 dark:border-teal-400 dark:bg-stone-950" />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-stone-900 sm:text-xl dark:text-white">
                {job.role} <span className="text-teal-700 dark:text-teal-400">· {job.company}</span>
              </h3>
              <p className="font-mono text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                {job.period}
                {job.place && ` · ${job.place}`}
              </p>
            </div>
            <ul className="mt-4 space-y-2 text-[15px] text-stone-600 sm:text-base dark:text-stone-400">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 flex-none rounded-full bg-teal-600/60 dark:bg-teal-400/60" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="03 / projects" title="Selected work">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {projects.map((p, i) => (
          <Reveal
            as="article"
            key={p.name}
            delay={(i % 2) * 120}
            onMouseMove={trackSpotlight}
            className={`${card} spotlight group flex flex-col p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-600/40 hover:shadow-xl hover:shadow-teal-900/5 sm:p-6 dark:hover:border-teal-400/40 dark:hover:shadow-black/40`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 font-mono text-sm font-semibold text-white shadow-md shadow-teal-700/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              {p.period && <span className="font-mono text-xs whitespace-nowrap text-stone-500">{p.period}</span>}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-stone-900 transition-colors group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
              {p.name}
            </h3>
            <p className="mt-0.5 text-sm text-teal-700 dark:text-teal-400">{p.org}</p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-teal-700 dark:text-teal-400">
                View project <Icon.arrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="mask-fade-x group relative -mx-4 overflow-hidden py-2 sm:mx-0">
      <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="rounded-full border border-stone-200 bg-white px-4 py-2 font-mono text-sm whitespace-nowrap text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Skills() {
  const all = skills.flatMap((s) => s.items)
  return (
    <Section id="skills" eyebrow="04 / skills" title="Tools of the trade">
      <Reveal>
        <Marquee items={all} />
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 2) * 120} onMouseMove={trackSpotlight} className={`${card} spotlight p-5 sm:p-6`}>
            <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">{s.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="cursor-default rounded-lg bg-stone-100 px-3 py-1.5 text-sm text-stone-800 transition duration-200 hover:-translate-y-0.5 hover:bg-teal-700 hover:text-white dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-teal-500 dark:hover:text-stone-950"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
        <Reveal onMouseMove={trackSpotlight} className={`${card} spotlight p-5 sm:p-6`}>
          <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">Education</h3>
          <p className="mt-3 font-semibold text-stone-900 dark:text-white">{education.degree}</p>
          <p className="text-stone-600 dark:text-stone-400">{education.school}</p>
          <p className="mt-1 font-mono text-xs text-stone-500">
            {education.period} · {education.note}
          </p>
        </Reveal>
        <Reveal delay={120} onMouseMove={trackSpotlight} className={`${card} spotlight p-5 sm:p-6`}>
          <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">Languages</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {languages.map((l) => (
              <span key={l} className="rounded-lg bg-stone-100 px-3 py-1.5 text-sm text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                {l}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contact" eyebrow="05 / contact" title="Let's work together">
      <Reveal className="relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-6 sm:p-12 dark:border-stone-800 dark:bg-stone-900">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 animate-blob rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10" />
        <div className="relative">
          <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            Open to backend engineering roles and interesting projects. The fastest way to reach me is email.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={`mailto:${profile.email}`} primary className="min-w-0">
              <Icon.mail className="h-4 w-4 flex-none" /> <span className="truncate">{profile.email}</span>
            </ButtonLink>
            <button
              onClick={copy}
              className="rounded-lg border border-stone-200 px-4 py-2.5 text-sm font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 sm:border-transparent dark:border-stone-800 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
            >
              <span key={copied} className="inline-block animate-fade-up [animation-duration:0.4s]">
                {copied ? 'Copied ✓' : 'Copy email'}
              </span>
            </button>
          </div>
          <div className="mt-8 grid gap-2 border-t border-stone-200 pt-6 sm:grid-cols-3 sm:pt-8 dark:border-stone-800">
            {[
              { href: profile.linkedin, label: 'LinkedIn', I: Icon.linkedin, color: 'text-[#0a66c2] dark:text-[#4c9be8]', ext: true },
              { href: profile.github, label: 'GitHub', I: Icon.github, color: 'text-stone-900 dark:text-white', ext: true },
              { href: profile.cv, label: 'Résumé (PDF)', I: Icon.download, color: 'text-teal-700 dark:text-teal-400', download: true },
            ].map(({ href, label, I, color, ext, download }) => (
              <a
                key={label}
                href={href}
                {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(download ? { download: true } : {})}
                className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <I className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${color}`} />
                <span className="text-sm font-medium text-stone-800 dark:text-stone-200">{label}</span>
                <Icon.arrowRight className="ml-auto h-4 w-4 -translate-x-2 text-stone-400 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

function BackToTop() {
  const { y } = useScroll()
  const show = y > 600
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed right-4 bottom-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-900/20 transition duration-300 hover:-translate-y-1 hover:bg-teal-800 sm:right-6 sm:bottom-6 dark:bg-teal-500 dark:text-stone-950 dark:hover:bg-teal-400 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <Icon.arrowUp className="h-5 w-5" />
    </a>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with React &amp; Tailwind · hosted on GitHub Pages</p>
        </div>
      </footer>
      <BackToTop />
    </>
  )
}
