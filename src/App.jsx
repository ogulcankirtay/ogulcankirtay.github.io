import { useEffect, useState } from 'react'
import { profile, stats, experience, projects, skills, education, languages } from './data'

const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

/* ---------- icons ---------- */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
const Icon = {
  github: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.3-1.69-1.3-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.030 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.640-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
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
  menu: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p) => (
    <svg viewBox="0 0 24 24" {...stroke} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
}

/* ---------- building blocks ---------- */
const card = 'rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900'

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
      <p className="font-mono text-sm text-teal-700 dark:text-teal-400">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-white">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-xs text-stone-600 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-400">
      {children}
    </span>
  )
}

function ButtonLink({ href, children, primary, ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600'
  const style = primary
    ? 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-stone-950 dark:hover:bg-teal-400'
    : 'border border-stone-300 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800'
  return (
    <a href={href} className={`${base} ${style}`} {...rest}>
      {children}
    </a>
  )
}

/* ---------- theme ---------- */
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

/* ---------- header ---------- */
function Header() {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled || open
          ? 'border-stone-200 bg-stone-50/85 backdrop-blur dark:border-stone-800 dark:bg-stone-950/85'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-semibold tracking-tight text-stone-900 dark:text-white">
          Oğulcan Kırtay<span className="text-teal-700 dark:text-teal-400">.</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-md px-3 py-2 text-sm text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="rounded-md p-2 text-stone-600 hover:bg-stone-200/60 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            {dark ? <Icon.sun className="h-5 w-5" /> : <Icon.moon className="h-5 w-5" />}
          </button>
          <a
            href={profile.cv}
            download
            className="ml-1 hidden rounded-md bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800 sm:inline-block dark:bg-teal-500 dark:text-stone-950 dark:hover:bg-teal-400"
          >
            Download CV
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="rounded-md p-2 text-stone-600 hover:bg-stone-200/60 md:hidden dark:text-stone-400 dark:hover:bg-stone-800"
          >
            {open ? <Icon.close className="h-5 w-5" /> : <Icon.menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-stone-200 px-4 pb-4 md:hidden dark:border-stone-800">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 text-stone-700 dark:text-stone-300">
              {n.label}
            </a>
          ))}
          <a href={profile.cv} download className="mt-2 block py-3 font-medium text-teal-700 dark:text-teal-400">
            Download CV
          </a>
        </nav>
      )}
    </header>
  )
}

/* ---------- sections ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-stone-300)_1px,transparent_0)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] dark:bg-[radial-gradient(circle_at_1px_1px,var(--color-stone-800)_1px,transparent_0)]"
      />
      <div className="relative mx-auto max-w-5xl px-4 pt-36 pb-20 sm:px-6 sm:pt-44 sm:pb-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-900 dark:bg-teal-950/60 dark:text-teal-300">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
          {profile.title} at Quick Order
        </p>
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-stone-900 sm:text-7xl dark:text-white">{profile.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl dark:text-stone-400">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#contact" primary>
            <Icon.mail className="h-4 w-4" /> Get in touch
          </ButtonLink>
          <ButtonLink href={profile.cv} download>
            <Icon.download className="h-4 w-4" /> Download CV
          </ButtonLink>
        </div>
        <div className="mt-10 flex items-center gap-5 text-stone-500 dark:text-stone-400">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-stone-900 dark:hover:text-white">
            <Icon.github className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-stone-900 dark:hover:text-white">
            <Icon.linkedin className="h-5 w-5" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-sm">
            <Icon.pin className="h-4 w-4" /> {profile.location}
          </span>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="01 / about" title="Backend engineer with a banking background">
      <div className="grid gap-12 md:grid-cols-[1fr_auto]">
        <div className="space-y-5 text-lg leading-relaxed text-stone-600 dark:text-stone-400">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <dl className="grid grid-cols-3 gap-3 self-start md:w-56 md:grid-cols-1">
          {stats.map((s) => (
            <div key={s.label} className={`${card} rounded-xl p-4`}>
              <dt className="text-xs text-stone-500 dark:text-stone-400">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold text-stone-900 tabular-nums dark:text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" eyebrow="02 / experience" title="Where I've worked">
      <ol className="relative space-y-12 border-l border-stone-200 pl-6 sm:pl-8 dark:border-stone-800">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span className="absolute top-2 -left-[31px] h-3 w-3 rounded-full border-2 border-teal-700 bg-stone-50 sm:-left-[39px] dark:border-teal-400 dark:bg-stone-950" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-semibold text-stone-900 dark:text-white">
                {job.role} <span className="text-teal-700 dark:text-teal-400">· {job.company}</span>
              </h3>
              <p className="font-mono text-sm text-stone-500 dark:text-stone-400">
                {job.period}
                {job.place && ` · ${job.place}`}
              </p>
            </div>
            <ul className="mt-4 space-y-2 text-stone-600 dark:text-stone-400">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 flex-none rounded-full bg-stone-400 dark:bg-stone-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="03 / projects" title="Selected work">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.name}
            className={`${card} flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-teal-600/40 hover:shadow-lg hover:shadow-stone-200/60 dark:hover:border-teal-400/40 dark:hover:shadow-black/30`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold text-stone-900 dark:text-white">{p.name}</h3>
              {p.period && <span className="font-mono text-xs whitespace-nowrap text-stone-500">{p.period}</span>}
            </div>
            <p className="mt-0.5 text-sm text-teal-700 dark:text-teal-400">{p.org}</p>
            <p className="mt-4 flex-1 leading-relaxed text-stone-600 dark:text-stone-400">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer" className="mt-5 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400">
                View project →
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="04 / skills" title="Tools of the trade">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group} className={`${card} p-6`}>
            <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">{s.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="rounded-lg bg-stone-100 px-3 py-1.5 text-sm text-stone-800 dark:bg-stone-800 dark:text-stone-200">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className={`${card} p-6`}>
          <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">Education</h3>
          <p className="mt-3 font-semibold text-stone-900 dark:text-white">{education.degree}</p>
          <p className="text-stone-600 dark:text-stone-400">
            {education.school} · {education.period} · {education.note}
          </p>
        </div>
        <div className={`${card} p-6`}>
          <h3 className="font-mono text-sm text-stone-500 dark:text-stone-400">Languages</h3>
          <p className="mt-3 text-stone-800 dark:text-stone-200">{languages.join(' · ')}</p>
        </div>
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
      <div className={`${card} rounded-3xl p-6 sm:p-12`}>
        <p className="max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-400">
          Open to backend engineering roles and interesting projects. The fastest way to reach me is email.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={`mailto:${profile.email}`} primary>
            <Icon.mail className="h-4 w-4" /> <span className="break-all">{profile.email}</span>
          </ButtonLink>
          <button
            onClick={copy}
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
        </div>
        <div className="mt-8 grid gap-2 border-t border-stone-200 pt-8 sm:grid-cols-3 dark:border-stone-800">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl p-3 hover:bg-stone-100 dark:hover:bg-stone-800">
            <Icon.linkedin className="h-5 w-5 text-[#0a66c2] dark:text-[#4c9be8]" />
            <span className="text-sm font-medium text-stone-800 dark:text-stone-200">LinkedIn</span>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl p-3 hover:bg-stone-100 dark:hover:bg-stone-800">
            <Icon.github className="h-5 w-5 text-stone-900 dark:text-white" />
            <span className="text-sm font-medium text-stone-800 dark:text-stone-200">GitHub</span>
          </a>
          <a href={profile.cv} download className="flex items-center gap-3 rounded-xl p-3 hover:bg-stone-100 dark:hover:bg-stone-800">
            <Icon.download className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <span className="text-sm font-medium text-stone-800 dark:text-stone-200">Résumé (PDF)</span>
          </a>
        </div>
      </div>
    </Section>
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
    </>
  )
}
