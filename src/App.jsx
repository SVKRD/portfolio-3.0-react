
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  async function handleContactSubmit(event) {
    event.preventDefault()
    setSending(true)
    setFormError('')

    const form = event.currentTarget
    const formData = new FormData(form)

    const contactData = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    }

    try {
      const response = await fetch('https://portfolio-3-0-react.onrender.com/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      })

      const result = await response.json()

      if (response.ok && result.status === 'success') {
        setSubmitted(true)
        form.reset()
      } else {
        setFormError(result.message || 'Failed to send message.')
      }
    } catch (error) {
      setFormError('Could not connect to the server. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <nav className="navbar">
        <a href="#home" className="logo">Portfolio.</a>
        <ul>
          <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
          <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
          <li><a href="#services" className={activeSection === 'services' ? 'active' : ''}>Services</a></li>
          <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
          <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
        </ul>
      </nav>

      <section id="home">
        <div className="home-info">
          <h1>Vinod Kumar S</h1>
          <h2>Front-End Developer</h2>
          <p>I'm a passionate Web and Software Developer from Bengaluru.</p>
          <div className="home-buttons">
            <a
             href="/Vinod_Kumar_FSD_Resume.pdf"
             download="Vinod_Kumar_FSD_Resume.pdf"
             className="home-btn primary-btn"
              >Download Resume
            </a>
            <a href="#contact" className="home-btn secondary-btn">Contact Me</a>
            <a href="https://github.com/SVKRD" target="_blank" rel="noreferrer" className="home-btn secondary-btn">GitHub</a>
            <a href="https://www.linkedin.com/in/vinod-kumar-s-3136b61b1" target="_blank" rel="noreferrer" className="home-btn secondary-btn">LinkedIn</a>
          </div>
        </div>
        <div className="home-img">
          <div className="img-box">
            <img src="/img.png.png" alt="Vinod Kumar" />
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-img">
          <img src="/img2.png.png" alt="About Vinod" />
        </div>
        <div className="about-text">
          <h2>About <span>Me</span></h2>
          <h3>Front-End Developer</h3>
          <p>
            I enjoy creating clean, responsive, and user-friendly websites
            using HTML, CSS, and JavaScript. I am learning React and
            continuously improving my development skills through practical
            projects.
          </p>
        </div>
      </section>

      <section className="section" id="projects">
        <h2 className="section-title">My <span>Projects</span></h2>
        <div className="project-grid">
          <div className="project-card">
            <img src="/Youtube.png" alt="YouTube Clone Project" className="project-img" />
            <h3>YouTube Clone</h3>
            <p>A video platform interface built with frontend technologies.</p>
            <a href="https://github.com/SVKRD" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>

          <div className="project-card">
            <img src="/spotify.png" alt="Spotify Clone Project" className="project-img" />
            <h3>Spotify Clone</h3>
            <p>A music player with play, pause, next, previous, and volume controls.</p>
            <a href="https://github.com/SVKRD/Clone-Spotify" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>

          <div className="project-card">
            <img src="/Rockpaperscissors.png" alt="Rock Paper Scissors Project" className="project-img" />
            <h3>Rock Paper Scissors</h3>
            <p>An interactive game built using HTML, CSS, and JavaScript.</p>
            <a href="https://github.com/SVKRD/Rock-Paper-Scissors" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>

          <div className="project-card">
            <img src="/AgeCalculator.png" alt="Age Calculator Project" className="project-img" />
            <h3>Age Calculator</h3>
            <p>A tool that calculates age from the user's date of birth.</p>
            <a href="https://github.com/SVKRD" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>

          <div className="project-card">
            <img src="/Digitalclock.png" alt="Digital Clock Project" className="project-img" />
            <h3>Digital Clock</h3>
            <p>A real-time digital clock with a responsive interface.</p>
            <a href="https://github.com/SVKRD" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>

          <div className="project-card">
            <img src="/Password%20Generator.png" alt="Password Generator Project" className="project-img" />
            <h3>Password Generator</h3>
            <p>A tool for generating random passwords.</p>
            <a href="https://github.com/SVKRD/Generate-Password" target="_blank" rel="noreferrer" className="project-btn">View Project</a>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <h2 className="section-title">My <span>Services</span></h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>Building responsive and interactive websites using HTML, CSS, JavaScript, and React.</p>
          </div>
          <div className="service-card">
            <h3>Web Design</h3>
            <p>Creating modern, attractive, and user-friendly website layouts with responsive designs.</p>
          </div>
          <div className="service-card">
            <h3>Application Development</h3>
            <p>Developing practical applications with a focus on functionality, usability, and performance.</p>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <h2 className="section-title">My <span>Skills</span></h2>
        <div className="skills-grid">
          {[
            ['HTML', 90],
            ['CSS', 85],
            ['JavaScript', 75],
            ['React', 70],
            ['Core Java', 60],
          ].map(([name, percent]) => (
            <div className="skill" key={name}>
              <div className="skill-label">
                <span>{name}</span>
                <span>{percent}%</span>
              </div>
              <div className="skill-bar">
                <div className="fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2 className="section-title">Contact <span>Me</span></h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Work Together</h3>
            <p>I'm excited to connect with recruiters and teams looking for passionate Front-End Developers.</p>
            <p>Email: <a href="mailto:vinod1996reddy@gmail.com">vinod1996reddy@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/SVKRD" target="_blank" rel="noreferrer">Visit my GitHub</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/vinod-kumar-s-3136b61b1" target="_blank" rel="noreferrer">Connect with me</a></p>
          </div>

          {submitted ? (
            <div className="success-card">
              <div className="success-icon">✓</div>
              <h2>Form submitted successfully!</h2>
              <p>Thank you for reaching out to us.</p>
              <p>We'll review your submission and get back to you soon.</p>
              <button type="button" onClick={() => setSubmitted(false)}>
                ← Go Back
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input name="name" type="text" placeholder="Your Name" required />
              <input name="email" type="email" placeholder="Your Email" required />
              <input name="subject" type="text" placeholder="Subject" required />
              <textarea name="message" placeholder="Your Message" rows="5" required />

              <button type="submit" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>

              {formError && <p role="alert">{formError}</p>}
            </form>
          )}
        </div>
      </section>

      <footer className="footer">
        <p>Copyright © {new Date().getFullYear()} Vinod Kumar S. All Rights Reserved.</p>
        <a href="#home" className="back-to-top">Back to Top ↑</a>
      </footer>
    </>
  )
}

export default App
