
import './App.css'

const projects = [
  {
    number: '01',
    name: 'Student Management System',
    type: 'FULL STACK WEB APPLICATION',
    description:
      'A full-stack student management platform with role-based Admin, Teacher and Student dashboards, academic record management, student profile updates, document uploads, verification workflows, search and pagination.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/Dikshap721/Student-Management-System',
  },
  {
    number: '02',
    name: 'QueryQuest',
    type: 'JAVA BACKEND PROJECT',
    description:
      'An SQL practice platform where users can solve database problems using a Spring Boot backend and MySQL.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    github: 'https://github.com/Dikshap721/QueryQuest',
  },
  {
    number: '03',
    name: 'AI Assistant',
    type: 'AI-POWERED APPLICATION',
    description:
      'An AI assistant with a knowledge base, document management, Excel imports, user authentication and analytics.',
    tech: ['React', 'Spring Boot', 'MySQL', 'Qdrant', 'Docker'],
    github: 'https://github.com/Dikshap721/AI-Assistant-Demo',
  },
]

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React.js',
  'Node.js', 'Express.js', 'MongoDB',
  'Java', 'Spring Boot', 'MySQL', 'Git & GitHub',
]

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">Portfolio<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact" className="nav-contact">Let's Talk</a>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
            <h1>
              Building digital
              <br />
              experiences with
              <br />
              <span>code & creativity.</span>
            </h1>
            <p className="hero-description">
              I'm a Full Stack Developer passionate about creating
              modern websites, useful applications and intelligent
              digital solutions.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work ↗
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Me
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              Available for freelance opportunities
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>MY DEVELOPER PROFILE</span>
                <span>✳</span>
              </div>
              <div className="code-symbol">{'{ }'}</div>
              <h2>Think. Build. Create.</h2>
              <p>Turning ideas into functional digital products.</p>
              <div className="visual-tags">
                <span>Frontend</span>
                <span>Backend</span>
                <span>AI</span>
              </div>
            </div>
            <div className="floating-badge">✦ Developer</div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2 className="section-title">
            A little about <span>what I do.</span>
          </h2>
          <p className="about-text">
            I enjoy developing complete web applications, from
            designing user-friendly interfaces to building backend
            services and connecting databases. I love learning new
            technologies and solving real-world problems through code.
          </p>
        </section>

        <section className="section" id="skills">
          <p className="eyebrow">02 / MY TOOLKIT</p>
          <h2 className="section-title">
            Technologies I <span>work with.</span>
          </h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <span>✳</span>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h2 className="section-title">
            Projects I've <span>built.</span>
          </h2>
          <p className="section-description">
            A selection of applications that demonstrate my
            development skills and practical experience.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.type}</span>
                  <span>{project.number}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <p className="eyebrow">04 / WHAT I OFFER</p>
          <h2 className="section-title">
            Services I can <span>provide.</span>
          </h2>
          <div className="services-grid">
            <article className="service-card">
              <span className="service-icon">✳</span>
              <h3>Frontend Development</h3>
              <p>Responsive and user-friendly websites using React, HTML, CSS and JavaScript.</p>
            </article>
            <article className="service-card">
              <span className="service-icon">⌘</span>
              <h3>Full Stack Development</h3>
              <p>Complete web applications with frontend, backend, APIs and database integration.</p>
            </article>
            <article className="service-card">
              <span className="service-icon">◈</span>
              <h3>Backend & API Development</h3>
              <p>Backend services, REST APIs, authentication and database solutions.</p>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2 className="section-title">
            Have a project in <span>mind?</span>
          </h2>
          <p className="section-description">
            I'm interested in freelance opportunities and exciting
            development projects. Let's connect!
          </p>
          <a
            href="https://github.com/Dikshap721"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Connect on GitHub ↗
          </a>
          <a
            href="mailto:dikshapal594@gmail.com"
            className="btn btn-primary"
          >
            Email Me
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">Portfolio<span>.</span></a>
        <p>Designed & built with React. © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App