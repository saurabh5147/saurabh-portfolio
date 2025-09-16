import { useEffect, useRef, useState } from 'react'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function useActiveSection(ids) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observers = []
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(id)
          })
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [ids])
  return active
}

export default function App() {
  const active = useActiveSection(NAV.map((n) => n.id))
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const isDark = stored ? stored === 'dark' : false
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <Header active={active} onToggleTheme={() => setDark((d) => !d)} dark={dark} />
      <main className="mx-auto max-w-6xl px-4">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
        <footer className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} Saurabh Prakash</footer>
      </main>
    </div>
  )
}

function Header({ active, onToggleTheme, dark }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-gray-950/60 border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="font-bold text-xl sm:text-2xl">Saurabh Prakash</div>
        <nav className="hidden gap-2 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400 ${
                active === n.id ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-300'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="rounded-md border border-gray-200 dark:border-gray-800 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-900"
            aria-label="Toggle dark mode"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  )
}

function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 ${className}`}>
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">{title}</h2>
      {children}
    </section>
  )
}

function Hero() {
  const [imgSrc, setImgSrc] = useState('/profile.jpg')
  useEffect(() => {
    // Cache-bust to avoid stale blank image
    setImgSrc('/profile.jpg?v=' + Date.now())
  }, [])
  return (
    <section id="home" className="scroll-mt-24 py-16">
      <div className="grid items-center gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">IT Specialist | Cloud & Endpoint Management | Technical Support</h1>
          <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
            Hardworking and self-motivated IT professional with 2+ years of experience in providing technical support, managing IT infrastructure, and administering cloud platforms.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/resume.pdf" className="rounded-md bg-primary-600 px-5 py-2.5 text-white shadow transition hover:bg-primary-700">Download Resume</a>
            <a href="#contact" className="rounded-md border border-gray-200 px-5 py-2.5 transition hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-900">Contact Me</a>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="mx-auto h-48 w-48 overflow-hidden rounded-full ring-4 ring-primary-100 border border-gray-200 shadow-md dark:border-gray-800 dark:ring-primary-900/30 sm:h-56 sm:w-56 md:ml-auto md:mr-0">
            <img
              src={imgSrc}
              alt="Portrait of Saurabh Prakash"
              className="h-full w-full object-cover scale-105"
              loading="eager"
              onError={(e) => {
                // Simple fallback if image fails to load
                e.currentTarget.src = '/vite.svg'
              }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-gray-500 md:text-right">Photo loaded from <code>public/profile.jpg</code></p>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-3xl text-gray-700 dark:text-gray-300">
        I’m Saurabh, an IT Specialist focused on cloud productivity, endpoint management, and secure, reliable IT operations. I enjoy building efficient workflows, ensuring compliance, and creating smooth onboarding experiences.
      </p>
    </Section>
  )
}

function Skills() {
  const skills = [
    'IT Infrastructure (Mac & Windows OS Support)',
    'Cloud Platforms (Google Workspace, Microsoft 365)',
    'Endpoint Security (Sophos, Bitdefender)',
    'MDM Tools (Intune, Jamf Pro, SOTI)',
    'Access Control & Compliance',
    'Onboarding/Offboarding Operations',
    'Technical Troubleshooting',
    'Inventory Management',
  ]
  return (
    <Section id="skills" title="Skills">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <li key={s} className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
            <span className="text-sm font-medium text-gray-800 group-hover:text-primary-700 dark:text-gray-200 dark:group-hover:text-primary-300">{s}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Experience() {
  const items = [
    {
      title: 'IT Specialist',
      company: 'Skan AI',
      period: 'July 2024 – Present',
      details: 'Managed Microsoft 365, Intune, Rippling, ensured endpoint compliance, user accounts, access control.',
    },
    {
      title: 'IT Associate',
      company: 'Rupifi Technology Solutions',
      period: 'Sep 2022 – March 2024',
      details: 'Administered Google Workspace, Office 365, implemented Sophos/Bitdefender, MDM platforms, onboarding/offboarding, inventory.',
    },
    {
      title: 'IT Consultant',
      company: '',
      period: 'Feb 2022 – Aug 2022',
      details: 'Provided IT infrastructure management, troubleshooting, service desk support.',
    },
  ]
  return (
    <Section id="experience" title="Experience">
      <div className="relative ml-3 border-l-2 border-gray-200 dark:border-gray-800">
        {items.map((item, idx) => (
          <div key={idx} className="relative mb-8 pl-6">
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-primary-600 bg-white dark:bg-gray-950" />
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{item.title} <span className="text-gray-500">{item.company && `· ${item.company}`}</span></h3>
                <span className="text-xs text-gray-500">{item.period}</span>
              </div>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-base font-semibold">B.Tech in Computer Science & Engineering (2016-2020)</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">Feroze Gandhi Institute of Engineering & Technology – Raebareli</p>
      </div>
    </Section>
  )
}

function Projects() {
  const items = [
    { name: 'Machine Learning Internship – IIT BHU (2018)', link: '#' },
    { name: 'Glass Identification System using Machine Learning (2019)', link: '#' },
  ]
  return (
    <Section id="projects" title="Certifications & Projects">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((p) => (
          <li key={p.name} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">{p.name}</span>
              <a href={p.link} className="text-primary-600 hover:underline">View</a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <p>📞 +91 9001204816</p>
          <p>📧 <a className="text-primary-600 hover:underline" href="mailto:sp5147110@gmail.com">sp5147110@gmail.com</a></p>
          <p>📍 Bangalore, Karnataka</p>
        </div>
        <form className="md:col-span-2 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-800 dark:bg-gray-900" placeholder="Name" required />
            <input className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-800 dark:bg-gray-900" placeholder="Email" type="email" required />
          </div>
          <textarea className="h-32 w-full resize-y rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-primary-500 dark:border-gray-800 dark:bg-gray-900" placeholder="Message" required />
          <button className="rounded-md bg-primary-600 px-5 py-2.5 text-white shadow transition hover:bg-primary-700" type="submit">Send</button>
        </form>
      </div>
      <Achievements />
    </Section>
  )
}

function Achievements() {
  const items = [
    'Represented school in division-level volleyball tournaments.',
    'Coordinated college cultural festivals & vendor management.',
  ]
  return (
    <div className="mt-12">
      <h3 className="mb-4 text-xl font-semibold">Achievements</h3>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((a) => (
          <li key={a} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">{a}</li>
        ))}
      </ul>
    </div>
  )
}
