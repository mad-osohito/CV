import { useState, useRef } from 'react'
import { Attractor } from './Motion.jsx'
import { usePageMotion } from './usePageMotion.js'
import { profile, experience, projects, skills, achievements } from './profile.js'
import './index.css'
import './App.css'

const nav = [['overview', 'Overview'], ['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Stack'], ['education', 'Education'], ['contact', 'Contact']]
const paths = {
  github: <><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6 4.4 4.4 0 0 0 18.3 2S17.2 1.7 15 3.3a11.5 11.5 0 0 0-6 0C6.8 1.7 5.7 2 5.7 2A4.4 4.4 0 0 0 5.6 6 4.7 4.7 0 0 0 4.3 9.6c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.9V21"/></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  moon: <path d="M20.5 14a8.5 8.5 0 0 1-10.5-10.5A9 9 0 1 0 20.5 14Z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  print: <><path d="M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3"/><path d="M7 14h10v7H7zM17 11h.01"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
}
function Icon({ name, size = 17 }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg> }
function External({ href, children, className = '' }) { return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="arrow" size={14}/></a> }
function Tags({ items }) { return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div> }
function Heading({ number, title, path }) { return <div className="section-heading"><div><span className="section-number">{number}</span><h2>{title}</h2></div><span className="path">{path}</span></div> }
function getTheme() { try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' } }

export default function App() {
  const [theme, setTheme] = useState(getTheme)
  const [menu, setMenu] = useState(false)
  const siteRef = useRef(null)
  usePageMotion(siteRef)
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* storage may be unavailable */ }
  }

  return <div ref={siteRef} className="site" data-theme={theme}>
    <div className="scroll-progress" aria-hidden="true"/>
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#overview"><span className="brand-mark">M.</span><span className="brand-name">mad/osohito</span></a>
        <nav className={menu ? 'navigation open' : 'navigation'} aria-label="Main navigation">
          {nav.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title="Switch theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'}/></button>
          <a href={profile.github} className="icon-btn" aria-label="GitHub profile" target="_blank" rel="noopener noreferrer"><Icon name="github" size={19}/></a>
          <button className="icon-btn menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}><Icon name="menu"/></button>
        </div>
      </div>
    </header>

    <main id="main-content" className="layout">
      <section id="overview" className="hero-section">
        <div className="hero-frame">
          <div className="hero-topline"><span><b>●</b> INDEPENDENT BY DESIGN</span><span>47°55′ N / ULAANBAATAR, MN</span></div>
          <div className="hero-art" aria-hidden="true"><div className="art-halo"/><Attractor light={theme === 'light'}/><div className="art-label"><span>FIG. 01 / LORENZ ATTRACTOR</span><span>σ 10 · ρ 28 · β 8/3</span></div></div>
          <div className="hero-main">
            <p className="eyebrow">SOFTWARE ENGINEERING / MACHINE LEARNING</p>
            <div className="wordmark" aria-hidden="true">MAD<span>.</span></div>
            <h1>{profile.name}<span> / @{profile.handle}</span></h1>
            <p className="hero-lead">Curiosity without permission.</p>
            <p className="hero-text">Machine learning, computer vision and open systems. I build to understand, not just to use.</p>
            <div className="hero-actions"><a href="#projects" className="btn primary">Explore my work <span aria-hidden="true">↘</span></a><External href={profile.github} className="btn secondary">GitHub</External></div>
          </div>
          <div className="signal-strip"><a href="#experience" className="scroll-link"><span>↓</span> SCROLL TO EXPLORE</a><span>ORDER / CHAOS</span><span>PORTFOLIO — 2026</span></div>
        </div>
      </section>
      <section className="manifesto reveal" aria-label="Engineering philosophy"><span>00 / PHILOSOPHY</span><p>Question the system.<br/>Understand the system.<br/><em>Open the system.</em></p><div>Open tools. Reproducible experiments. Evidence over assumptions.</div></section>

      <section id="experience" className="content-section reveal">
        <Heading number="01" title="Experience" path="/ work"/>
        <div className="timeline">
          {experience.map(job => <article className="job reveal" key={job.company}>
            <span className={'timeline-dot' + (job.current ? ' current' : '')} aria-hidden="true"/>
            <div className="job-top"><div><h3>{job.company}</h3><p className="job-role">{job.role} <span>· {job.focus}</span></p></div><span className="date">{job.period}</span></div>
            <p>{job.description}</p>
            <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            <Tags items={job.stack}/>
          </article>)}
        </div>
      </section>

      <section id="projects" className="content-section reveal">
        <Heading number="02" title="Selected work" path="/ experiments"/>
        <p className="section-intro">Academic, professional and personal projects. Private work is summarized without internal code or data.</p>
        <div className="project-grid">
          {projects.map(p => <article className="project reveal" key={p.name}>
            <div className="project-top"><span className="project-kind">{p.type}</span><span className="muted mono">{p.mark}</span></div>
            <h3>{p.url ? <External href={p.url}>{p.name}</External> : p.name}</h3>
            <span className="project-date">{p.kind}</span>
            <p>{p.description}</p>
            <p className="detail">{p.details}</p>
            {p.metrics && <div className="metrics">{p.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>}
            <Tags items={p.stack}/>
          </article>)}
        </div>
        <External href={profile.github} className="text-link">Browse GitHub repositories</External>
      </section>

      <section id="skills" className="content-section reveal">
        <Heading number="03" title="Technical stack" path="/ toolkit"/>
        <div className="skill-grid">{skills.map(([name, items]) => <article className="skill" key={name}><h3>{name}</h3><Tags items={items}/></article>)}</div>
      </section>

      <section id="education" className="content-section reveal">
        <Heading number="04" title="Education & research" path="/ academia"/>
        <article className="education"><div className="job-top"><div><h3>Mongolian University of Science and Technology</h3><p className="job-role">BSc · Software Engineering</p></div><span className="date">Graduated June 2026</span></div><p>School of Information and Communication Technology</p><Tags items={['Machine learning', 'Computer vision', 'Probability & statistics', 'Algorithms', 'Database systems']}/></article>
        <article className="education"><div className="job-top"><div><h3>Graduate coursework</h3><p className="job-role">Applied Mathematics · MUST</p></div><span className="date">2026</span></div><p>Computational mathematics, optimization and big data analysis.</p></article>
        <div className="research"><h3>Research interests</h3><p>Applied probability & statistics · optimization · machine learning · computational science · bioinformatics</p></div>
        <div className="achievement-list"><h3>Selected achievements</h3>{achievements.map(([title, desc]) => <div className="achievement" key={title}><span className="achievement-mark">+</span><div><strong>{title}</strong><p>{desc}</p></div></div>)}</div>
      </section>

      <section id="contact" className="content-section contact reveal">
        <Heading number="05" title="Get in touch" path="/ contact"/>
        <p>Happy to discuss open-source software, machine learning, research and technical collaboration.</p>
        <div className="hero-actions">
          <a href={'mailto:' + profile.email} className="btn primary"><Icon name="mail"/>Email me</a>
          <External href={profile.linkedin} className="btn secondary">LinkedIn</External>
          <External href={profile.github} className="btn secondary">GitHub</External>
          <External href={profile.art} className="btn secondary">Digital art</External>
          <button className="btn secondary" onClick={() => window.print()}><Icon name="print"/> Print / save CV</button>
        </div>
        <div className="contact-meta"><span><Icon name="pin" size={15}/>{profile.location}</span><a href={'mailto:' + profile.email} className="email-address">{profile.email}</a></div>
      </section>

      <footer><span>© 2026 {profile.name}</span><span>Built with React + Vite · <External href={profile.source}>Source code</External></span></footer>
    </main>
  </div>
}
