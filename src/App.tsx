
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const linkedin = 'https://www.linkedin.com/in/benjamin-nasha-777116321/'
  const github = 'https://github.com/benjaminnashaelonga'

  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const elements = document.querySelectorAll(
      '.section, .skill-card, .project-card'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement

            element.animate(
              [
                { opacity: 0, transform: 'translateY(35px)' },
                { opacity: 1, transform: 'translateY(0)' }
              ],
              {
                duration: 750,
                delay: 80,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
              }
            )

            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo" onClick={closeMenu}>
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
          Me contacter ↗
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="status">
            <i /> DISPONIBLE POUR COLLABORER
          </span>

          <p className="intro">BONJOUR, JE SUIS</p>

          <h1>
            Benjamin<br />
            <span>Nasha.</span>
          </h1>

          <h2>
            Développeur Full-Stack <span>&</span> spécialiste IT.
          </h2>

          <p className="description">
            Je conçois des expériences numériques modernes et des solutions
            technologiques avec passion, créativité et rigueur.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Découvrir mes projets ↗
            </a>

            <a href="#contact" className="secondary-button">
              Me contacter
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
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="code-card">
            <span className="code-dots">● ● ●</span>
            <p><span>const</span> developer = {'{'}</p>
            <p className="indent">name: <b>"Benjamin Nasha"</b>,</p>
            <p className="indent">role: <b>"Full-Stack"</b>,</p>
            <p className="indent">passion: <b>"Technology"</b></p>
            <p>{'}'}</p>
            <p className="code-end">// Building the future.</p>
          </div>

          <div className="visual-label">
            CREATIVITY × TECHNOLOGY
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <p className="section-tag">01 / À PROPOS</p>

        <h2>
          Construire. Apprendre.<br />
          <span>Innover.</span>
        </h2>

        <p className="section-text">
          Passionné par le développement logiciel et les technologies de
          l'information, je développe mes compétences pour concevoir des
          applications utiles, performantes et modernes.
        </p>
      </section>

      <section className="section" id="skills">
        <p className="section-tag">02 / COMPÉTENCES</p>

        <h2>
          Mon arsenal <span>technique.</span>
        </h2>

        <div className="skills-grid">
          {[
            'JavaScript',
            'TypeScript',
            'Python',
            'React',
            'Node.js',
            'FastAPI',
            'MySQL'
          ].map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}<span>↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="section-tag">03 / PROJETS</p>

        <h2>
          Du code aux <span>solutions.</span>
        </h2>

        <div className="project-card">
          <div className="cyber-preview">
            <div className="preview-heading">
              <strong>CYBERSENTINEL</strong>
              <span>● SYSTEM ONLINE</span>
            </div>

            <div className="cyber-stats">
              {[
                ['ASSETS', '128'],
                ['THREATS', '07'],
                ['ALERTS', '12']
              ].map(([label, value]) => (
                <div className="cyber-stat" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <p className="preview-caption">
              SECURITY MONITORING · THREAT DETECTION · REPORTS
            </p>

            <div className="chart-bars">
              {[35, 55, 42, 75, 48, 90, 62, 100, 70, 85, 52, 95, 65, 80]
                .map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
            </div>
          </div>

          <span className="project-category">01 / CYBERSÉCURITÉ</span>
          <h3>CyberSentinel</h3>

          <p>
            Plateforme de gestion et de surveillance de la cybersécurité.
            Centralisation des actifs, gestion des menaces, alertes de sécurité
            et génération de rapports.
          </p>

          <span className="project-status">
            Projet en développement
          </span>

          <div className="project-links">
            <a
              href="https://github.com/benjaminnashaelonga/CyberSentinel"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              Voir le code source ↗
            </a>
          </div>
        </div>

        <div className="project-card">
          <div className="ride-preview">
            <div className="ride-heading">
              NASHA <span>RIDE.</span>
              <small>PREMIUM MOBILITY</small>
            </div>

            <div className="ride-map">
              <div className="road road-one" />
              <div className="road road-two" />
              <div className="ride-car">🚘</div>
              <span>● Chauffeurs disponibles</span>
            </div>

            <div className="ride-features">
              <span>LOCALISATION</span>
              <span>RÉSERVATION</span>
              <span>TRANSPORT</span>
            </div>
          </div>

          <span className="project-category">02 / MOBILITÉ</span>
          <h3>Nasha Ride</h3>

          <p>
            Application mobile de transport VTC conçue pour faciliter
            la mise en relation entre passagers et chauffeurs.
          </p>

          <span className="project-status">
            Projet en développement
          </span>
        </div>
      </section>

      <section className="section" id="education">
        <p className="section-tag">04 / PARCOURS</p>

        <h2>
          Formation & <span>expérience.</span>
        </h2>

        <div className="timeline-grid">
          <div className="project-card">
            <span className="project-category">FORMATION · EN COURS</span>
            <h3>Master en cybersécurité</h3>
            <p>ISIPA</p>
            <p>
              Approfondissement des compétences en sécurité informatique.
            </p>
          </div>

          <div className="project-card">
            <span className="project-category">FORMATION · 2026</span>
            <h3>Licence en Génie Logiciel</h3>
            <p>ISIPA</p>
            <p>Diplôme obtenu en 2026.</p>
          </div>

          <div className="project-card">
            <span className="project-category">EXPÉRIENCE · MARS – MAI 2026</span>
            <h3>Stagiaire informatique</h3>
            <p>Office des Routes — Département informatique</p>
            <p>
              Conception et développement d'une application de gestion
              de bibliothèque avec Python.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <p className="section-tag">05 / CONTACT</p>

        <h2>
          Un projet en tête ?<br />
          <span>Parlons-en.</span>
        </h2>

        <p>
          Je suis ouvert aux collaborations et aux nouvelles opportunités.
        </p>

        <a
          href="mailto:Benjaminnasha4@gmail.com"
          className="primary-button"
        >
          M'envoyer un email ↗
        </a>

        <p className="contact-email">Benjaminnasha4@gmail.com</p>

        <div className="social-links contact-socials">
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </section>

      <footer>
        <a href="#" className="logo">BN<span>.</span></a>

        <p>© 2026 Benjamin Nasha. Tous droits réservés.</p>

        <div className="footer-links">
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>

        <span>BUILT WITH PASSION.</span>
      </footer>
    </main>
  )
}

export default App
