import { useEffect, useRef, useState } from 'react'

// --- Data ---
const skills = [
  { icon: '☕', title: 'Languages', tags: ['Java', 'JavaScript'] },
  { icon: '⚙️', title: 'Backend', tags: ['Java', 'Spring Boot', 'REST APIs', 'JWT Authentication'] },
  { icon: '🎨', title: 'Frontend', tags: ['React.js', 'HTML', 'CSS', 'JavaScript'] },
  { icon: '🗄️', title: 'Database', tags: ['MySQL', 'DBMS'] },
  { icon: '🐳', title: 'DevOps & Cloud', tags: ['Docker', 'Docker Compose', 'Kubernetes'] },
  { icon: '🛠️', title: 'Tools & Frameworks', tags: ['Git', 'GitHub', 'Postman'] },
  { icon: '🧠', title: 'Core Concepts', tags: ['Data Structures & Algorithms (DSA)', 'OOPs', 'SDLC', 'CRUD Operations', 'API Integration'] },
]

const experience = [
  {
    role: 'Java Full Stack Developer Intern',
    company: 'SkyIlX Technological Pvt. Ltd.',
    date: 'Jan 2025 – Present',
    highlight: true,
    desc: [
      'Worked on Rainbow ERP, an enterprise web application, contributing to the dairy service module',
      'Built and designed clean, user-friendly frontend screens for the dairy service using React.js',
      'Developed secure backend REST APIs using Java and Spring Boot to handle dairy module data logic',
      'Designed relational database tables in MySQL to manage and store all service records',
      'Used Docker, Docker Compose, and Kubernetes to containerize and test microservices locally',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Vault of Code (AICTE)',
    date: 'Dec 2025 – Jan 2026',
    highlight: false,
    desc: [
      'Developed and optimized responsive, mobile-first web pages using HTML, CSS, and JavaScript',
      'Engineered reusable UI modules to ensure UI consistency and code maintenance efficiencies',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'CodSoft',
    date: 'Oct 2025 – Nov 2025',
    highlight: false,
    desc: [
      'Created modern landing pages and corporate web applications with semantic HTML and modular CSS',
      'Managed cross-platform responsiveness ensuring seamless compatibility on mobile and desktop',
    ],
  },
]

const projects = [
  {
    visual: 'docker', emoji: '💬', badge: 'Full Stack',
    title: 'DevSnippet — Code Snippet Sharing Platform',
    subtitle: 'React.js, Java, Spring Boot, MySQL',
    desc: 'A social networking application for engineers to publish, view, and interact with syntax-highlighted code snippets. Built with complex state-driven components and a secure full-stack architecture.',
    bullets: [
      'Engineered a social networking app for publishing & interacting with code snippets',
      'Built complex state-driven components for interactive code posting systems',
      'Full-stack: React.js frontend, Spring Boot backend, MySQL database',
    ],
    tech: ['React.js', 'Java', 'Spring Boot', 'MySQL'],
    links: [
      { label: '📂 GitHub →', href: 'https://github.com/Leela200503/DevSnippet.git', secondary: false },
    ],
  },
  {
    visual: 'ai', emoji: '🤖', badge: 'AI / ML',
    title: 'AI-Generated Media Detection App',
    subtitle: 'JavaScript, External API Integration, CSS',
    desc: 'A browser-based scanning platform to flag whether digital media is artificially synthesized by AI. Integrates third-party microservices for model predictions with async logic and graceful error handling.',
    bullets: [
      'Detects whether digital media structures are AI-synthesized',
      'Integrated third-party microservices for model predictions',
      'Implemented async logic and graceful user error exceptions',
    ],
    tech: ['JavaScript', 'External API Integration', 'CSS'],
    links: [
      { label: '🌐 Live Demo →', href: 'https://ai-generated-media-prediction-wvhf.vercel.app/', secondary: false },
      { label: '📂 GitHub ↗', href: 'https://github.com/Leela200503/AI-Generated-Media-Prediction', secondary: true },
    ],
  },
  {
    visual: 'job', emoji: '🎓', badge: 'Full Stack',
    title: 'Student Management System',
    subtitle: 'React.js, Spring Boot, MySQL',
    desc: 'A centralized full-stack system for administrators to perform comprehensive CRUD operations on educational data profiles, with interactive frontend forms connected to secure backend endpoints.',
    bullets: [
      'Centralized admin system for CRUD on complex educational data profiles',
      'Connected interactive frontend forms directly to secure backend endpoints',
      'Persisted object relationships inside a unified MySQL engine',
    ],
    tech: ['Spring Boot', 'React.js', 'MySQL'],
    links: [{ label: '📂 GitHub →', href: 'https://github.com/Leela200503/Student-Management-System-.git', secondary: false }],
  },
]

const achievements = [
  { icon: '🥈', title: '2nd Place — CSS Battle', sub: 'Front-End Design Competition' },
  { icon: '🏆', title: 'College Topper', sub: 'CGPA 9.12 — Academic Excellence' },
  { icon: '💡', title: 'Hackathon Competitor', sub: 'Code4Change & Hackabhigna (2025)' },
  { icon: '🌐', title: 'Google Student Ambassador', sub: 'Campus Technical Contributor' },
  { icon: '🎖️', title: 'NCC Certified', sub: 'National Cadet Corps' },
]

const stats = [
  { target: 9.12, label: 'CGPA', isFloat: true },
  { target: 3, label: 'Internships', isFloat: false },
  { target: 3, label: 'Projects', isFloat: false },
  { target: 148, label: 'LeetCode', isFloat: false },
]

// --- Hooks ---
function useIntersection(ref, threshold = 0.1) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return visible
}

// --- Counter Component ---
function Counter({ target, isFloat }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  const visible = useIntersection(ref, 0.5)

  useEffect(() => {
    if (!visible) return
    const dur = 1500
    const t0 = performance.now()
    function step(t) {
      const p = Math.min((t - t0) / dur, 1)
      setVal(isFloat ? (p * target).toFixed(2) : Math.round(p * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, target, isFloat])

  return <span ref={ref} className="stat-num">{val}</span>
}

// --- Animated Item ---
function AnimatedItem({ className, delay = 0, children }) {
  const ref = useRef()
  const visible = useIntersection(ref)
  return (
    <div ref={ref} className={`${className} ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

// --- Canvas BG ---
function BgCanvas() {
  const ref = useRef()
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.2 + 0.3, o: Math.random() * 0.6 + 0.1,
    }))
    let raf
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(56,189,248,0.04)'; ctx.lineWidth = 1
      const gs = 60
      for (let x = 0; x < canvas.width; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke() }
      for (let y = 0; y < canvas.height; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke() }
      stars.forEach(s => {
        ctx.beginPath(); ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.o})`; ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(raf) }
  }, [])
  return <canvas ref={ref} id="bg-canvas" />
}

// --- Cursor ---
function Cursor() {
  const curRef = useRef()
  const ringRef = useRef()
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const onMove = e => {
      mx = e.clientX; my = e.clientY
      curRef.current.style.left = mx + 'px'; curRef.current.style.top = my + 'px'
    }
    document.addEventListener('mousemove', onMove)
    let raf
    function animRing() {
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12
      if (ringRef.current) { ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px' }
      raf = requestAnimationFrame(animRing)
    }
    animRing()
    const els = document.querySelectorAll('a, button, .skill-card, .project-card, .contact-link, .about-highlight-item')
    const over = () => { curRef.current.style.transform = 'translate(-50%,-50%) scale(2)'; curRef.current.style.background = 'var(--accent2)'; ringRef.current.style.width = '60px'; ringRef.current.style.height = '60px' }
    const out = () => { curRef.current.style.transform = 'translate(-50%,-50%) scale(1)'; curRef.current.style.background = 'var(--accent)'; ringRef.current.style.width = '36px'; ringRef.current.style.height = '36px' }
    els.forEach(el => { el.addEventListener('mouseenter', over); el.addEventListener('mouseleave', out) })
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])
  return (<><div className="cursor" ref={curRef} /><div className="cursor-ring" ref={ringRef} /></>)
}

// --- Particles ---
function Particles() {
  const items = Array.from({ length: 20 }, (_, i) => ({
    left: Math.random() * 100,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 15,
  }))
  return (
    <div className="particles">
      {items.map((p, i) => (
        <div key={i} className="particle" style={{
          left: p.left + '%',
          animationDuration: p.duration + 's',
          animationDelay: p.delay + 's',
        }} />
      ))}
    </div>
  )
}

// --- Resume Modal ---
function ResumeModal({ open, onClose }) {
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [onClose])

  return (
    <div className={`modal-overlay ${open ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <span className="modal-title">📄 Leela Parashuram Shyavi — Resume</span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="resume-preview">
            <div className="rp-name">LEELA PARASHURAM SHYAVI</div>
            <div className="rp-contact">+91 9110898696 | leelashyavi@gmail.com | linkedin.com/in/leela-shyavi-b474b934a | github.com/Leela200503 | Bengaluru, Karnataka</div>
            <div className="rp-section">
              <div className="rp-section-title">Professional Summary</div>
              Detail-oriented Java Full Stack Developer with hands-on experience designing, building, and deploying responsive web applications. Proven track record of developing enterprise-level ERP features and full-stack modules using Java, Spring Boot, React.js, and relational databases. Adept at managing containerized microservices with Docker and Kubernetes within a modern SDLC environment. Seeking an entry-level opportunity to contribute technical expertise and scale robust software solutions.
            </div>
            <div className="rp-section">
              <div className="rp-section-title">Technical Skills</div>
              <ul className="rp-list">
                <li><strong>Languages:</strong> Java, JavaScript</li>
                <li><strong>Frontend:</strong> HTML, CSS, JavaScript, React.js</li>
                <li><strong>Backend:</strong> Java, Spring Boot, REST APIs, JWT Authentication</li>
                <li><strong>Databases:</strong> MySQL, DBMS</li>
                <li><strong>DevOps &amp; Cloud:</strong> Docker, Docker Compose, Kubernetes</li>
                <li><strong>Tools &amp; Frameworks:</strong> Git, GitHub, Postman</li>
                <li><strong>Core Concepts:</strong> DSA, OOPs, SDLC, CRUD Operations, API Integration</li>
              </ul>
            </div>
            <div className="rp-section">
              <div className="rp-section-title">Experience</div>
              <div className="rp-item-title">Java Full Stack Developer Intern – SkyIlX Technological Pvt. Ltd. | Jan 2025 – Present</div>
              <ul className="rp-list">
                <li>Worked on Rainbow ERP, contributing to the dairy service module</li>
                <li>Built frontend screens for the dairy service using React.js</li>
                <li>Developed backend REST APIs using Java and Spring Boot</li>
                <li>Designed relational database tables in MySQL</li>
                <li>Used Docker, Docker Compose, and Kubernetes to containerize microservices</li>
              </ul>
              <br />
              <div className="rp-item-title">Web Development Intern – Vault of Code (AICTE) | Dec 2025 – Jan 2026</div>
              <ul className="rp-list">
                <li>Developed responsive, mobile-first web pages using HTML, CSS, and JavaScript</li>
                <li>Engineered reusable UI modules for consistency and code maintainability</li>
              </ul>
              <br />
              <div className="rp-item-title">Web Development Intern – CodSoft | Oct 2025 – Nov 2025</div>
              <ul className="rp-list">
                <li>Created modern landing pages with semantic HTML and modular CSS</li>
                <li>Managed cross-platform responsiveness for mobile and desktop</li>
              </ul>
            </div>
            <div className="rp-section">
              <div className="rp-section-title">Projects</div>
              <div className="rp-item-title">DevSnippet — Code Snippet Sharing Platform</div>
              <div className="rp-item-sub">React.js, Java, Spring Boot, MySQL | github.com/Leela200503/DevSnippet.git</div>
              <ul className="rp-list">
                <li>Social networking app for engineers to publish and interact with syntax-highlighted code snippets</li>
                <li>Built complex state-driven components for interactive code posting and UI layouts</li>
              </ul>
              <br />
              <div className="rp-item-title">Student Management System</div>
              <div className="rp-item-sub">React.js, Spring Boot, MySQL | github.com/Leela200503/Student-Management-System-.git</div>
              <ul className="rp-list">
                <li>Centralized full-stack system for CRUD operations on educational data profiles</li>
                <li>Connected frontend forms to secure backend endpoints with unified MySQL data persistence</li>
              </ul>
              <br />
              <div className="rp-item-title">AI-Generated Media Detection App</div>
              <div className="rp-item-sub">JavaScript, External API Integration, CSS | Live: ai-generated-media-prediction-wvhf.vercel.app</div>
              <ul className="rp-list">
                <li>Browser-based platform to flag AI-synthesized digital media</li>
                <li>Integrated third-party microservices for model predictions with async logic and error handling</li>
              </ul>
            </div>
            <div className="rp-section">
              <div className="rp-section-title">Achievements &amp; Certifications</div>
              <ul className="rp-list">
                <li>2nd Place — CSS Battle (Front-End Design Competition)</li>
                <li>Hackathon Competitor — Code4Change &amp; Hackabhigna (2025)</li>
                <li>Google Student Ambassador &amp; Campus Technical Contributor</li>
                <li>NCC Certified — National Cadet Corps</li>
                <li>LeetCode — 148 problems solved</li>
              </ul>
            </div>
            <div className="rp-section">
              <div className="rp-section-title">Education</div>
              <div className="rp-item-title">Bachelor of Engineering (CSE) – VTU</div>
              <div className="rp-item-sub">Government Engineering College Talakal, Koppal, KA | CGPA: 9.12/10.0 | 2022 – 2026</div>
              <br />
              <div className="rp-item-title">Pre-University (PCMB)</div>
              <div className="rp-item-sub">Score: 82.5% | Completed 2022</div>
              <br />
              <div className="rp-item-title">SSLC (Secondary School)</div>
              <div className="rp-item-sub">Score: 84.25% | Completed 2020</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- Main App ---
export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Cursor />
      <BgCanvas />
      <ResumeModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* NAV */}
      <nav>
        <div className="nav-logo">LS.</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#whatibring">What I Bring</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <a href="#" onClick={e => { e.preventDefault(); setModalOpen(true) }} style={{ color: 'var(--accent)' }}>Resume ↗</a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero">
        <Particles />
        <div className="hero-content">
          <div className="hero-tag"><span className="dot" />Open to entry-level opportunities</div>
          <h1 className="hero-name">
            <span className="line1">Leela</span>
            <span className="line2">Shyavi</span>
          </h1>
          <p className="hero-role">Java Full Stack Developer <span className="highlight">| Spring Boot | Microservices | Docker | React.js</span></p>
          <p className="hero-desc">Building scalable web applications using Java, Spring Boot, and modern DevOps practices. Passionate about backend development, system design, and deploying production-ready applications.</p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View Projects ↓</a>
            <a href="#contact" className="btn-secondary">Get In Touch →</a>
            <a href="#" onClick={e => { e.preventDefault(); setModalOpen(true) }} className="btn-secondary">📄 View Resume</a>
          </div>
        </div>
        <div className="hero-avatar">
          <div className="avatar-glow" />
          <div className="avatar-ring">
            <div className="avatar-inner">💻</div>
          </div>
        </div>
        <div className="scroll-hint"><div className="line" />Scroll</div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        {stats.map((s, i) => (
          <div key={i} className="stat-item">
            <Counter target={s.target} isFloat={s.isFloat} />
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Who I am</div>
            <h2 className="section-title">About<br />Me</h2>
          </div>
          <div className="about-inner">
            <p className="about-text">
              I am a Java Full Stack Developer with hands-on experience in building scalable applications using Spring Boot, React.js, and Microservices architecture.<br /><br />
              I have developed and deployed real-world projects using Docker and REST APIs, with a strong focus on backend performance and system design.<br /><br />
              I am passionate about problem-solving, debugging, and continuously learning modern technologies to build efficient and production-ready systems.
            </p>
            <div className="about-highlights">
              {[
                { icon: '🐳', text: <>Containerized enterprise apps with <strong>Docker, Docker Compose & Kubernetes</strong>, building microservice-based ERP modules for production use.</> },
                { icon: '⚡', text: <>Experienced in <strong>Spring Boot REST APIs</strong>, JWT authentication, and enterprise ERP development on a real-world platform (Rainbow ERP).</> },
                { icon: '🏆', text: <>College Topper with <strong>CGPA 9.12</strong>, active hackathon competitor, and recognized Google Student Ambassador.</> },
                { icon: '🧩', text: <>Consistent DSA practitioner on <strong>LeetCode (148 solved)</strong> — sharpening algorithmic thinking and interview readiness.</> },
              ].map((item, i) => (
                <div key={i} className="about-highlight-item">
                  <span className="ahi-icon">{item.icon}</span>
                  <div>{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">What I know</div>
            <h2 className="section-title">Technical<br />Skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((s, i) => (
              <div key={i} className="skill-card">
                <div className="skill-card-icon">{s.icon}</div>
                <div className="skill-card-title">{s.title}</div>
                <div className="skill-tags">
                  {s.tags.map((t, j) => <span key={j} className="skill-tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Where I've worked</div>
            <h2 className="section-title">Work<br />Experience</h2>
          </div>
          <div className="exp-list">
            {experience.map((e, i) => (
              <AnimatedItem key={i} className="exp-item" delay={i * 100}>
                <div className="exp-dot" />
                <div className="exp-content">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div className="exp-role">{e.role}</div>
                    {e.highlight && <span style={{ background: 'rgba(56,189,248,0.15)', border: '1px solid var(--accent)', borderRadius: '2rem', padding: '0.15rem 0.65rem', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.08em' }}>CURRENT</span>}
                  </div>
                  <div className="exp-company">{e.company}</div>
                  <div className="exp-date">{e.date}</div>
                  <ul className="exp-desc">
                    {e.desc.map((d, j) => <li key={j}>{d}</li>)}
                  </ul>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">What I've built</div>
            <h2 className="section-title">Featured<br />Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <AnimatedItem key={i} className="project-card" delay={i * 150}>
                <div className={`project-visual ${p.visual}`}>
                  <div className="decoration" />
                  {p.emoji}
                  <div className="project-badge">{p.badge}</div>
                </div>
                <div className="project-body">
                  <div className="project-title">{p.title}</div>
                  {p.subtitle && <div style={{ fontSize: '0.75rem', color: 'var(--accent2)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>{p.subtitle}</div>}
                  <ul style={{ margin: '0 0 1.25rem 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {p.bullets.map((b, j) => (
                      <li key={j} style={{ listStyle: 'none', display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                        <span style={{ color: 'var(--accent)', flexShrink: 0 }}>→</span>{b}
                      </li>
                    ))}
                  </ul>
                  <div className="project-tech">
                    {p.tech.map((t, j) => <span key={j} className="tech-chip">{t}</span>)}
                  </div>
                  <div className="project-links">
                    {p.links.map((l, j) => l.href
                      ? <a key={j} href={l.href} target="_blank" rel="noreferrer" className={`project-link ${l.secondary ? 'secondary' : ''}`}>{l.label}</a>
                      : <span key={j} className="project-link" style={{ color: 'var(--muted)', cursor: 'default' }}>{l.label}</span>
                    )}
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT I BRING */}
      <section id="whatibring" style={{ background: 'var(--bg)' }}>
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Why hire me</div>
            <h2 className="section-title">What I<br />Bring</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {[
              { icon: '☕', title: 'Strong Backend in Java & Spring Boot', desc: 'Hands-on experience building RESTful APIs and enterprise ERP modules using Java and Spring Boot — with real-world deployment on a production platform (Rainbow ERP at SkyIlX).' },
              { icon: '🐳', title: 'Docker, Kubernetes & Deployment', desc: 'Real experience containerizing full-stack applications using Docker, Docker Compose, and Kubernetes — deploying microservices for an enterprise-level ERP system.' },
              { icon: '🧠', title: 'Problem-Solving (DSA + Debugging)', desc: 'Active LeetCode practitioner with 148 problems solved and strong algorithmic thinking. Experienced in debugging and optimizing production-level applications.' },
              { icon: '🚀', title: 'Full-Stack Production-Ready Apps', desc: 'Ability to build end-to-end applications — from React.js frontends to Spring Boot backends with MySQL — that are scalable, secure, and ready for real-world use.' },
            ].map((item, i) => (
              <AnimatedItem key={i} className="skill-card" delay={i * 120}>
                <div className="skill-card-icon">{item.icon}</div>
                <div className="skill-card-title" style={{ color: 'var(--text)', marginBottom: '0.6rem' }}>{item.title}</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.7 }}>{item.desc}</p>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Recognition</div>
            <h2 className="section-title">Achievements &<br />Certifications</h2>
          </div>
          <div className="achievements-grid">
            {achievements.map((a, i) => (
              <AnimatedItem key={i} className="achievement-card" delay={i * 100}>
                <div className="achievement-icon">{a.icon}</div>
                <div className="achievement-title">{a.title}</div>
                <div className="achievement-sub">{a.sub}</div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Academic Background</div>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="edu-card">
            <div className="edu-icon">🎓</div>
            <div>
              <div className="edu-degree">Bachelor of Engineering<br />Computer Science & Engineering</div>
              <div className="edu-institution">VTU — Visvesvaraya Technological University</div>
              <div className="edu-detail">Government Engineering College Talakal, Koppal, Karnataka | 2022 – 2026</div>
              <div className="cgpa-badge">⭐ CGPA: 9.12 — College Topper</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section-wrap">
          <div className="section-header">
            <div className="section-eyebrow">Let's connect</div>
            <h2 className="section-title">Get In<br />Touch</h2>
          </div>
          <div className="contact-inner">
            <div>
              <p className="contact-blurb">Open to Java Full Stack roles, internships, and collaborative projects. Let's build something great together.</p>
              <div className="contact-links">
                {[
                  { icon: '📧', label: 'Email', value: 'leelashyavi@gmail.com', href: 'mailto:leelashyavi@gmail.com' },
                  { icon: '📱', label: 'Phone', value: '+91 9110898696', href: 'tel:+919110898696' },
                  { icon: '💼', label: 'LinkedIn', value: 'leela-shyavi-b474b934a', href: 'https://www.linkedin.com/in/leela-shyavi-b474b934a' },
                  { icon: '🐙', label: 'GitHub', value: 'github.com/Leela200503', href: 'https://github.com/Leela200503' },
                  { icon: '🧩', label: 'LeetCode', value: 'leetcode.com/Leela200503', href: 'https://leetcode.com/Leela200503' },
                ].map((c, i) => (
                  <a key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-link">
                    <span className="contact-link-icon">{c.icon}</span>
                    <div className="contact-link-info">
                      <div className="contact-link-label">{c.label}</div>
                      <div className="contact-link-value">{c.value}</div>
                    </div>
                  </a>
                ))}
                <div className="contact-link" style={{ cursor: 'default' }}>
                  <span className="contact-link-icon">📍</span>
                  <div className="contact-link-info">
                    <div className="contact-link-label">Location</div>
                    <div className="contact-link-value">Bengaluru, Karnataka, India</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="resume-cta">
              <div className="resume-cta-title">📄 Want my full resume?</div>
              <p className="resume-cta-desc">Click below to view my complete resume with all details about my experience, skills, projects, and achievements.</p>
              <button className="resume-btn" onClick={() => setModalOpen(true)}>📄 Open Resume Viewer</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>© 2026 <span>Leela Parashuram Shyavi</span>. All rights reserved.</div>
        <div>Built with ♥ | Java Full Stack Developer</div>
      </footer>
    </>
  )
}