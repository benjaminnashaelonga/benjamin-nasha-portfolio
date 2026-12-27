
import { useEffect, useState } from 'react'
import './App.css'
import Scene3D from './Scene3D'

const linkedin = 'https://www.linkedin.com/in/benjamin-nasha-777116321/'
const github = 'https://github.com/benjaminnashaelonga'
const email = 'benjaminasha4@gmail.com'

const skillGroups = [
  {
    title: 'Développement',
    number: '01',
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python']
  },
  {
    title: 'Backend & données',
    number: '02',
    skills: ['FastAPI', 'MySQL', 'API REST']
  },
  {
    title: 'Systèmes & sécurité',
    number: '03',
    skills: ['Linux', 'Kali Linux', 'Cybersécurité']
  }
]

const experiences = [
  {
    date: 'EN COURS',
    type: 'FORMATION',
    title: 'Master en cybersécurité',
    place: 'ISIPA',
    description:
      'Approfondissement des connaissances en sécurité informatique et protection des systèmes.'
  },
  {
    date: '2026',
    type: 'FORMATION',
    title: 'Licence en Génie Logiciel',
    place: 'ISIPA',
    description:
      'Formation en conception, développement et gestion de solutions logicielles.'
  },
  {
    date: 'MARS — MAI 2026',
    type: 'EXPÉRIENCE',
    title: 'Stagiaire informatique',
    place: 'Office des Routes',
    description:
      'Conception et développement d’une application de gestion de bibliothèque avec Python.'
  }
]

const projectModules = [
  {
    number: '01',
    icon: '◈',
    title: 'Gestion des actifs',
    description:
      'Centraliser les équipements et les ressources informatiques dans un espace unique.'
  },
  {
    number: '02',
    icon: '⌁',
    title: 'Surveillance des menaces',
    description:
      'Suivre les événements de sécurité et faciliter leur analyse.'
  },
  {
    number: '03',
    icon: '⌘',
    title: 'Alertes & rapports',
    description:
      'Organiser les alertes et préparer des rapports de sécurité.'
  }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <Scene3D />
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          BN<span>.</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={closeMenu}>À propos</a>
          <a href="#skills" onClick={closeMenu}>Compétences</a>
          <a href="#projects" onClick={closeMenu}>Projets</a>
          <a href="#education" onClick={closeMenu}>Parcours</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Discutons <span>↗</span>
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content reveal">
          <div className="status">
            <i />
            DISPONIBLE POUR COLLABORER
          </div>

          <p className="eyebrow">BONJOUR, JE SUIS</p>

          <h1>
            Benjamin
            <br />
            <span>Nasha.</span>
          </h1>

          <h2>
            Développeur Full-Stack
            <br />
            <span>&</span> étudiant en cybersécurité.
          </h2>

          <p className="description">
            Je transforme des idées en solutions numériques.
            Passionné par le développement logiciel, les systèmes
            et les technologies de sécurité.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explorer mes projets <span>↗</span>
            </a>

            <a
              href="/documents/Benjamin_Nasha_CV.pdf"
              download
              className="secondary-button"
            >
              Télécharger mon CV ↓
            </a>
          </div>

          <div className="social-links">
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={`mailto:${email}`}>
              Email ↗
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="visual-glow" />

          <div className="visual-topline">
            <span>DEVELOPER PROFILE</span>
            <span>01 / 01</span>
          </div>

          <div className="code-card">
            <div className="code-header">
              <div className="code-dots">
                <i />
                <i />
                <i />
              </div>
              <span>developer.ts</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> developer = {'{'}</p>
              <p className="indent">name: <span className="code-green">'Benjamin Nasha'</span>,</p>
              <p className="indent">role: <span className="code-green">'Full-Stack Developer'</span>,</p>
              <p className="indent">focus: <span className="code-green">'Cybersecurity'</span>,</p>
              <p className="indent">mindset: <span className="code-green">'Always learning'</span></p>
              <p>{'}'}</p>
              <br />
              <p className="code-comment">// Turning ideas into reality.</p>
            </div>

            <div className="code-footer">
              <span>● SYSTEM READY</span>
              <span>BUILDING THE FUTURE</span>
            </div>
          </div>

          <div className="visual-bottomline">
            <span>CREATIVITY</span>
            <span>×</span>
            <span>TECHNOLOGY</span>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading reveal">
          <p className="section-tag">01 — À PROPOS</p>
          <h2>
            Au-delà du code,
            <br />
            <span>une vision.</span>
          </h2>
        </div>

        <div className="about-layout reveal">
          <p className="about-lead">
            Je suis Benjamin Nasha, passionné par la technologie,
            le développement logiciel et la cybersécurité.
          </p>

          <div className="about-details">
            <p>
              Mon objectif est de concevoir des applications utiles,
              performantes et accessibles, tout en développant une
              expertise solide dans la sécurité des systèmes informatiques.
            </p>
            <p>
              Chaque projet représente une occasion d'apprendre,
              d'expérimenter et de transformer une idée en quelque chose
              de concret.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading reveal">
          <p className="section-tag">02 — COMPÉTENCES</p>
          <h2>
            Mon univers
            <br />
            <span>technique.</span>
          </h2>
          <p className="section-intro">
            Les technologies et domaines que j'explore et utilise
            dans mon parcours.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card reveal" key={group.number}>
              <div className="skill-card-top">
                <span>{group.number} / 03</span>
                <span>↗</span>
              </div>

              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading reveal">
          <p className="section-tag">03 — PROJETS</p>
          <h2>
            Des idées.
            <br />
            <span>Des réalisations.</span>
          </h2>
          <p className="section-intro">
            Un aperçu de mon travail et de mon intérêt pour
            les solutions technologiques.
          </p>
        </div>

        <article className="project-card reveal">
          <div className="project-visual">
            <div className="project-window">
              <div className="window-bar">
                <div className="code-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>CYBERSENTINEL / DASHBOARD</span>
                <span className="online-indicator">● CONCEPT</span>
              </div>

              <div className="dashboard">
                <div className="dashboard-sidebar">
                  <strong>CS<span>.</span></strong>
                  <i />
                  <i />
                  <i />
                  <i />
                </div>

                <div className="dashboard-main">
                  <div className="dashboard-title">
                    <span>Security overview</span>
                    <small>INTERFACE DE PRÉSENTATION</small>
                  </div>

                  <div className="dashboard-stats">
                    <div>
                      <small>ASSETS</small>
                      <strong>128</strong>
                    </div>
                    <div>
                      <small>THREATS</small>
                      <strong>07</strong>
                    </div>
                    <div>
                      <small>ALERTS</small>
                      <strong>12</strong>
                    </div>
                  </div>

                  <div className="dashboard-chart">
                    {[35, 55, 42, 75, 48, 90, 62, 100, 70, 85, 52, 95]
                      .map((height, index) => (
                        <i key={index} style={{ height: `${height}%` }} />
                      ))}
                  </div>

                  <div className="dashboard-bottom">
                    <span>THREAT DETECTION</span>
                    <span>SECURITY REPORTS</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="dashboard-disclaimer">
              Aperçu visuel du concept — données illustratives.
            </p>
          </div>

          <div className="project-info">
            <div className="project-meta">
              <span>01 / CYBERSÉCURITÉ</span>
              <span className="project-status">EN DÉVELOPPEMENT</span>
            </div>

            <h3>CyberSentinel<span>.</span></h3>

            <p>
              Une plateforme de gestion et de surveillance de la
              cybersécurité. Le projet vise à centraliser les actifs,
              suivre les menaces, gérer les alertes et faciliter
              la génération de rapports.
            </p>

            <div className="project-tech">
              <span>Python</span>
              <span>React</span>
              <span>Security</span>
            </div>

            <a
              href="https://github.com/benjaminnashaelonga/CyberSentinel"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Explorer le code source <span>↗</span>
            </a>
          </div>
        </article>

        <div className="project-modules">
          <div className="modules-heading reveal">
            <p className="section-tag">FONCTIONNALITÉS ENVISAGÉES</p>
            <h3>
              Une vision construite
              <br />
              <span>autour de la sécurité.</span>
            </h3>
          </div>

          <div className="modules-grid">
            {projectModules.map((module) => (
              <article className="module-card reveal" key={module.number}>
                <div className="module-card-top">
                  <span>{module.number}</span>
                  <span className="module-icon">{module.icon}</span>
                </div>

                <h4>{module.title}</h4>
                <p>{module.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="section-heading reveal">
          <p className="section-tag">04 — PARCOURS</p>
          <h2>
            Mon parcours
            <br />
            <span>académique.</span>
          </h2>
        </div>

        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item reveal" key={item.title}>
              <div className="timeline-marker">
                <span>0{index + 1}</span>
              </div>

              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>{item.type}</span>
                  <span>{item.date}</span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-content reveal">
          <p className="section-tag">05 — CONTACT</p>

          <h2>
            Construisons
            <br />
            <span>quelque chose.</span>
          </h2>

          <p>
            Une opportunité, une collaboration ou une idée à développer ?
            Je serais ravi d'échanger avec vous.
          </p>

          <a href={`mailto:${email}`} className="primary-button">
            Me contacter par email <span>↗</span>
          </a>

          <a href={`mailto:${email}`} className="contact-email">
            {email}
          </a>
        </div>
      </section>

      <footer>
        <a href="#home" className="logo">BN<span>.</span></a>

        <p>© 2026 Benjamin Nasha. Tous droits réservés.</p>

        <div className="footer-links">
          <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </footer>
    </main>
  )
}

export default App
