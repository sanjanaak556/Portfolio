import { useEffect, useState } from 'react'
import './App.css'

const pages = ['home', 'about', 'projects', 'experience', 'contact']

const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/sanjana-ak/',
  github: 'https://github.com/sanjanaak556',
}

const socialProfiles = [
  { name: 'LinkedIn', url: socialLinks.linkedin },
  { name: 'GitHub', url: socialLinks.github },
].filter(({ url }) => url)

const independentProjects = [
  {
    number: '01',
    name: 'CricTrackerPro',
    type: 'Independent project',
    description:
      'A live cricket scoring and analytics platform with ball-by-ball updates, live commentary, and automatically calculated match statistics.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    detail:
      'Includes Admin, Scorer, and Viewer roles, PDF scorecards, and a modular API-connected architecture.',
    mark: 'CT',
    className: 'cricket',
    previewImage: '/projects/crictrackerpro-home.png',
    live: 'https://crictrackerpro-frontend.onrender.com/',
    frontendGithub: 'https://github.com/sanjanaak556/CricTrackerPro-frontend',
    backendGithub: 'https://github.com/sanjanaak556/CricTrackerPro-backend',
  },
  {
    number: '02',
    name: 'HungerHub',
    type: 'Independent project',
    description:
      'A responsive food ordering experience with dedicated Admin, Seller, and Customer modules.',
    stack: ['React', 'Redux Toolkit', 'React Router', 'Fake APIs'],
    detail:
      'Product and order management flows are powered by Redux Toolkit and client-side routing.',
    mark: 'HH',
    className: 'hunger',
    previewImage: '/projects/hungerhub-home.png',
    live: 'https://mini-project-food-order-website.vercel.app/',
    github: 'https://github.com/sanjanaak556/Mini-Project-Food-order-Website',
  },
]

const internshipProjects = [
  {
    name: 'Kannattu Insurance CRM',
    description:
      'Contributed to a role-based CRM for leads, quotes, policies, customer care, commissions, and branch workflows.',
    stack: 'React · TypeScript · Node.js · Express',
  },
  {
    name: 'Pixel Hours',
    description:
      'Worked on workforce time tracking, attendance, leave approvals, team administration, dashboards, and reports.',
    stack: 'React · TypeScript · Node.js · MongoDB',
  },
  {
    name: 'Deeba Holdings',
    description:
      'Contributed to a corporate website and CMS with dynamic content, careers, applications, and protected admin tools.',
    stack: 'React · TypeScript · Express · MongoDB',
  },
  {
    name: 'CrowdWorks',
    description:
      'Helped build the frontend for a crowdfunding platform with campaigns, blogs, project progress, and donor flows.',
    stack: 'HTML · CSS · JavaScript · Bootstrap',
  },
  {
    name: 'Champion Staffing',
    description:
      'Contributed to a job portal with staff and candidate access, resume uploads, and applicant status tracking.',
    stack: 'React · TypeScript · Node.js · MongoDB',
  },
]

const skillGroups = [
  {
    name: 'Frontend',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Redux Toolkit', 'React Router'],
  },
  {
    name: 'Backend & data',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Mongoose', 'JWT', 'Role-based access'],
  },
  {
    name: 'Tools & integrations',
    skills: ['Git', 'GitHub', 'Postman', 'Socket.io', 'Razorpay', 'Google Cloud Storage', 'Recharts', 'Zod'],
  },
]

const navLabels = {
  home: 'Home',
  about: 'About',
  projects: 'Projects',
  experience: 'Experience',
  contact: 'Contact',
}

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function PageLink({ to, children, className = '' }) {
  return (
    <a className={className} href={`#${to}`}>
      {children}
    </a>
  )
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  )
}

function ProjectCard({ project }) {
  const projectLinks = [
    project.live && { label: 'Live demo', url: project.live },
    project.frontendGithub && { label: 'Frontend repository', url: project.frontendGithub },
    project.backendGithub && { label: 'Backend repository', url: project.backendGithub },
    project.github && { label: 'Source code', url: project.github },
  ].filter(Boolean)

  return (
    <article className={`project-card ${project.className}`}>
      <div className={project.previewImage ? 'project-art has-preview' : 'project-art'}>
        {project.previewImage ? (
          <img
            className="project-preview-image"
            src={project.previewImage}
            alt={`${project.name} website homepage`}
          />
        ) : (
          <span className="project-monogram">{project.mark}</span>
        )}
        <span className="project-index">{project.number}</span>
        <span className="project-art-caption">
          {project.previewImage ? 'HOMEPAGE PREVIEW' : 'INDEPENDENT PROJECT'}
        </span>
      </div>
      <div className="project-card-body">
        <div className="project-card-heading">
          <div>
            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
          </div>
          <span className="project-open" aria-hidden="true">
            <ArrowIcon diagonal />
          </span>
        </div>
        <p className="project-description">{project.description}</p>
        <p className="project-detail">{project.detail}</p>
        <div className="tag-list">
          {project.stack.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>
        {projectLinks.length > 0 && (
          <div className="project-links">
            {projectLinks.map(({ label, url }) => (
              <a href={url} key={label} target="_blank" rel="noreferrer">
                {label} <ArrowIcon diagonal />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function HomePage() {
  return (
    <>
      <section className="home-hero page-shell">
        <div className="hero-copy">
          <p className="availability"><span /> OPEN TO OPPORTUNITIES</p>
          <p className="eyebrow">SOFTWARE DEVELOPER · KERALA, INDIA</p>
          <h1>Thoughtful code.<br /><span>Useful experiences.</span></h1>
          <p className="hero-intro">
            Hi, I’m Sanjana — a full-stack developer who enjoys turning
            practical ideas into clear, reliable web experiences.
          </p>
          <div className="hero-actions">
            <PageLink to="projects" className="button button-primary">Explore my work <ArrowIcon /></PageLink>
            <PageLink to="contact" className="button button-text">Let’s connect <ArrowIcon diagonal /></PageLink>
          </div>
          <div className="hero-meta">
            <span><b>02</b> personal projects</span>
            <i />
            <span><b>MERN</b> full-stack focus</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-grid" />
          <img className="portrait-image" src="/profile.jpg" alt="Sanjana A K" />
          <div className="floating-note note-top"><span className="note-dot" /> Building with purpose</div>
          <div className="floating-note note-bottom"><span>React</span><span>Node.js</span><span>MongoDB</span></div>
          <span className="visual-coordinate">11°52&apos;N&nbsp; 75°22&apos;E</span>
        </div>
        <div className="hero-side-label">PORTFOLIO&nbsp; / &nbsp;2026</div>
      </section>
      <section className="home-strip">
        <div className="page-shell strip-inner">
          <p>RECENTLY WORKED WITH</p>
          <div><span>Pixel Boho</span><b>·</b><span>Product teams</span><b>·</b><span>Real-world workflows</span></div>
        </div>
      </section>
      <section className="home-feature page-shell">
        <div className="feature-intro">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Building useful things,<br />with care in every detail.</h2>
          <PageLink to="about" className="text-link">More about me <ArrowIcon /></PageLink>
        </div>
        <p className="feature-copy">
          From responsive interfaces to backend APIs, I like understanding
          the whole problem—not just the screen in front of me. My experience
          spans independent builds and collaborative production projects.
        </p>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <div className="page-shell content-page">
      <SectionHeading eyebrow="ABOUT ME" title="Curious by nature. Developer by choice." copy="I enjoy making digital products feel simple, helpful, and dependable." />
      <div className="about-layout">
        <div className="about-note">
          <div className="about-monogram">SA</div>
          <p>Kannur, Kerala<br />India</p>
          <span>11°52&apos;N&nbsp; 75°22&apos;E</span>
        </div>
        <div className="about-story">
          <p className="lead-copy">
            I’m Sanjana, a software developer with hands-on experience building
            full-stack applications using the MERN stack.
          </p>
          <p>
            During my internship at Pixel Boho, I collaborated with a team on
            production-focused web applications—working across frontend
            experiences, REST APIs, validation, and feature delivery. Alongside
            that team work, I’ve independently built two projects that let me
            explore real-time data and complete product flows.
          </p>
          <p>
            I value clean interfaces, thoughtful problem-solving, and learning
            by building. I’m currently interested in opportunities where I can
            contribute, grow, and ship software that makes someone’s work easier.
          </p>
          <div className="about-facts">
            <div><strong>01</strong><span>Collaborative<br />team experience</span></div>
            <div><strong>02</strong><span>Independent<br />projects</span></div>
            <div><strong>∞</strong><span>Things left<br />to learn</span></div>
          </div>
        </div>
      </div>
      <div className="values-row">
        {[
          ['01 / CLARITY', 'Make it understandable', 'Readable code and intuitive interfaces are a great place to start.'],
          ['02 / CURIOSITY', 'Keep asking why', 'Understanding the problem leads to better solutions.'],
          ['03 / OWNERSHIP', 'Follow through', 'I care about the details between an idea and a reliable release.'],
        ].map(([label, heading, body]) => (
          <article className="value-card" key={label}>
            <p className="eyebrow">{label}</p><h3>{heading}</h3><p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function ProjectsPage() {
  return (
    <div className="page-shell content-page">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title={<>A couple of things<br />I built myself.</>}
        copy="These are my independent projects. Internship work is listed separately below as collaborative team contributions."
      />
      <div className="projects-grid">
        {independentProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
      <section className="team-work">
        <div className="team-work-heading">
          <div>
            <p className="eyebrow">COLLABORATIVE WORK</p>
            <h2>Built with a team at Pixel Boho.</h2>
          </div>
          <p>During my MERN Stack Developer internship, I contributed to these products alongside the team—not as solo projects.</p>
        </div>
        <div className="internship-project-list">
          {internshipProjects.map((project, index) => (
            <article className="internship-project" key={project.name}>
              <span className="internship-project-index">0{index + 1}</span>
              <div><h3>{project.name}</h3><p>{project.description}</p></div>
              <span className="internship-stack">{project.stack}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function ExperiencePage() {
  return (
    <div className="page-shell content-page">
      <SectionHeading eyebrow="EXPERIENCE & SKILLS" title="What I bring to the team." copy="A practical foundation in full-stack development, shaped by collaborative delivery and hands-on projects." />
      <section className="experience-card">
        <div className="experience-dates"><span>05.2026 — 11.2026</span><span>Kochi, Kerala</span></div>
        <div className="experience-description">
          <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>
          <h3>MERN Stack Developer Intern</h3>
          <p className="company-name">Pixel Boho</p>
          <ul>
            <li>Contributed to production-focused applications using React, TypeScript, Node.js, Express, and MongoDB.</li>
            <li>Built responsive interfaces, REST API features, role-based modules, and business workflows with the team.</li>
            <li>Collaborated on API integration, database design, validation, CRUD operations, testing, and maintenance using Git.</li>
          </ul>
          <PageLink to="projects" className="text-link">See team project contributions <ArrowIcon /></PageLink>
        </div>
      </section>
      <section className="skills-section">
        <div className="skills-heading"><p className="eyebrow">TOOLKIT</p><h2>Skills I work with.</h2></div>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.name}>
              <h3>{group.name}</h3>
              <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="education-section">
        <p className="eyebrow">EDUCATION & TRAINING</p>
        <div className="education-row">
          <div><h3>Full Stack Development (MERN)</h3><p>Illinois Tech, US · Certification · 2025</p></div>
          <span>01</span>
        </div>
        <div className="education-row">
          <div><h3>Full Stack Development (MERN)</h3><p>Entri Elevate & NSDC · 2025</p></div>
          <span>02</span>
        </div>
        <div className="education-row">
          <div><h3>Bachelor of Arts (General)</h3><p>Indira Gandhi National Open University · 2020–2024</p></div>
          <span>03</span>
        </div>
        <div className="education-row">
          <div><h3>Diploma in Education (D.Ed)</h3><p>Unity I.T.E Mattannur · 2017–2019</p></div>
          <span>04</span>
        </div>
      </section>
    </div>
  )
}

function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <div className="contact-copy">
        <p className="eyebrow">CONTACT</p>
        <h1>Have something<br />good in mind?</h1>
        <p>I’m open to conversations about developer roles, interesting projects, and opportunities to learn and contribute.</p>
        <a className="button button-primary" href="mailto:sanjanaak556@gmail.com">Email me <ArrowIcon diagonal /></a>
      </div>
      <div className="contact-details">
        <p className="eyebrow">REACH ME DIRECTLY</p>
        <a className="contact-link" href="mailto:sanjanaak556@gmail.com"><span>Email</span><strong>sanjanaak556@gmail.com</strong><ArrowIcon diagonal /></a>
        <a className="contact-link" href="tel:+918589097891"><span>Phone</span><strong>+91 85890 97891</strong><ArrowIcon diagonal /></a>
        {socialProfiles.length > 0 ? (
          <div className="contact-social-links">
            {socialProfiles.map(({ name, url }) => (
              <a href={url} key={name} target="_blank" rel="noreferrer">
                {name} <ArrowIcon diagonal />
              </a>
            ))}
          </div>
        ) : (
          <div className="contact-social-note">
            <span>LinkedIn & GitHub</span>
            <p>Add your profile URLs in <code>src/App.jsx</code> to turn these into direct links.</p>
          </div>
        )}
        <p className="contact-location"><span /> Based in Kannur, Kerala, India</p>
      </div>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState(() => {
    const initialPage = window.location.hash.slice(1)
    return pages.includes(initialPage) ? initialPage : 'home'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const updatePage = () => {
      const nextPage = window.location.hash.slice(1)
      setActivePage(pages.includes(nextPage) ? nextPage : 'home')
      setMenuOpen(false)
    }

    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  const content = {
    home: <HomePage />,
    about: <AboutPage />,
    projects: <ProjectsPage />,
    experience: <ExperiencePage />,
    contact: <ContactPage />,
  }[activePage]

  return (
    <div className="site-frame">
      <header className="site-header">
        <PageLink to="home" className="wordmark" aria-label="Sanjana A K home">s<span>.</span>ak</PageLink>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {pages.map((page) => (
            <PageLink
              className={activePage === page ? 'nav-link active' : 'nav-link'}
              key={page}
              to={page}
            >
              {navLabels[page]}
            </PageLink>
          ))}
        </nav>
        <PageLink to="contact" className="header-contact">Let&apos;s talk <ArrowIcon /></PageLink>
      </header>
      <main key={activePage}>{content}</main>
      <footer className="site-footer">
        <PageLink to="home" className="footer-wordmark">s<span>.</span>ak</PageLink>
        <p>Designed with intention. Built by Sanjana A K.</p>
        <div className="footer-social-links">
          {socialProfiles.map(({ name, url }) => (
            <a href={url} key={name} target="_blank" rel="noreferrer">{name}</a>
          ))}
        </div>
        <PageLink to="contact">Say hello <ArrowIcon /></PageLink>
      </footer>
    </div>
  )
}

export default App
