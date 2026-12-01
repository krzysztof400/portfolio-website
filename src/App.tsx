import { lazy, Suspense, useSyncExternalStore } from 'react'
import { education, experience, projects } from './portfolio'

const views = [
  { id: 'work', label: 'Work' },
  { id: 'personal', label: 'Personal' },
  { id: 'feed', label: 'Feed' },
] as const

const workSections = [
  { id: 'aboutMe', label: 'About me' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
]

const socialLinks = [
  { name: 'GitHub', icon: 'github.png', href: 'https://github.com/krzysztof400' },
  { name: 'Instagram', icon: 'instagram.png', href: 'https://www.instagram.com/krzysztof_400/' },
  { name: 'LinkedIn', icon: 'linkedin.png', href: 'https://www.linkedin.com/in/krzysztof400/' },
]

const base = import.meta.env.BASE_URL
const Feed = lazy(() => import('./Feed'))

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getView() {
  return views.find(({ id }) => window.location.hash === `#${id}`)?.id ?? 'work'
}

export default function App() {
  const view = useSyncExternalStore(subscribeToHash, getView)

  return (
    <div className="layout">
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>Skip to content</a>

      <header className="profile">
        <img className="portrait" src={`${base}1792155131287.jpg`} alt="" width="400" height="400" />
        <h1>Krzysztof Zając</h1>
        <p className="role">Software Engineer</p>
        <p>Algorithmic Informatics student<br />Wrocław University of Science and Technology</p>

        <div className="profile-action">
          <a className="cv-link" href={`${base}Krzysztof_Zajac_CV.pdf`}>View CV <span>PDF</span></a>
        </div>

        {view === 'work' && <WorkNavigation className="sidebar-nav" />}

        <ul className="social-links" aria-label="Social profiles">
          {socialLinks.map(({ name, icon, href }) => (
            <li key={name}><a href={href}><img src={`${base}icons/${icon}`} alt={name} width="40" height="40" /></a></li>
          ))}
        </ul>
      </header>

      <main id="main" tabIndex={-1}>
        <nav className="view-switch" aria-label="Portfolio views">
          {views.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>

        <div className="view" key={view}>
          {view === 'work' && <Work />}
          {view === 'personal' && <Personal />}
          {view === 'feed' && (
            <Suspense fallback={<p className="tile" role="status">Loading feed…</p>}>
              <Feed />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  )
}

function WorkNavigation({ className }: { className: string }) {
  return (
    <nav className={`work-nav ${className}`} aria-label="Work sections">
      {workSections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>
  )
}

function Work() {
  return (
    <>
      <WorkNavigation className="mobile-nav" />
      <section id="aboutMe">
        <h2>About me</h2>
        <div className="tile">
          <p>I study Algorithmic Informatics at Wrocław University of Science and Technology. I’m drawn to logic and algorithms, and I like seeing how those ideas hold up in a compiler or a distributed system.</p>
        </div>
      </section>

      <section id="experience">
        <h2>Work experience</h2>
        <ul className="tile-list">
          {experience.map(({ title, organization, period, bullets }) => (
            <li className="tile" key={organization}>
              <h3>{title}</h3>
              <p className="meta">{organization} · {period}</p>
              <ul className="job-bullets" role="list">
                {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul className="tile-list">
          {projects.map(({ title, description, href }) => (
            <li key={title}>
              <a className="tile tile-link" href={href} target="_blank" rel="noopener noreferrer">
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="education">
        <h2>Education</h2>
        <ul className="tile-list">
          {education.map(({ title, organization, period, description, courses }) => (
            <li className="tile" key={organization}>
              <h3>{title}</h3>
              <p className="meta">{organization} · {period}</p>
              {description && <p>{description}</p>}
              {courses && (
                <>
                  <h4>Relevant coursework</h4>
                  <ul className="detail-list">
                    {courses.map((course) => <li key={course}>{course}</li>)}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Personal() {
  return (
    <section>
      <h2>Personal</h2>
      <div className="tile">
        <p>Outside engineering, I play chess, take part in Oxford debates, and host a <a href="https://radioluz.pl">radio show</a> where I explore philosophy, poetry and other ideas, often far form mainstream.</p>
        <p>In mathematics, I’m drawn to logic, set theory, theory of compilers and the philosophy of mathematics.</p>
        <p>Recently I started interdisciplinary studies focusing on physics, culture and humanity, economy and political science.</p>
        <p>I’m interested in the Roman Empire, and seventeenth-century Europe. I am terryfied yet intressted by rise of anti-humanist ideas in contemporary discours, likes of Nick Land are subject of my article that i&apos;m writing with profesor Mirosław Kocur.</p>
        <p>Above all I love talking to people, listening to them, trying to understand them, I couldn&apos;t live without my community and I am always eager to get to know new buddies ;3</p>
      </div>
    </section>
  )
}
