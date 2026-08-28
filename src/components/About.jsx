import { memo } from 'react'
import './About.css'
import heroImg from '../assets/About/hero.jpg'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Skills organized by category
const skillsRow1 = [
  'User Research',
  'User Personas',
  'Information Architecture',
  'User Flows',
  'Wireframing',
  'Prototyping',
  'Interaction Design',
  'Responsive Design',
  'Design Systems',
  'Brand Identity',
]

const skillsRow2 = [
  'Figma',
  'Framer',
  'Photoshop',
  'Illustrator',
  'InDesign',
  'Campaign Collateral',
  'Print Design',
  'Typography',
  'Layout & Composition',
  'Premiere Pro',
]

function About() {
  const photoRef = useScrollReveal()
  const headingRef = useScrollReveal()
  const marqueeRef = useScrollReveal()

  return (
    <section className="about-section" id="about">
      <span className="section-title-label">About Me</span>

      <div className="about-body">
        {/* Photo — positioned independently, higher z-index */}
        <div className="about-photo-wrap reveal-left" ref={photoRef}>
          <img src={heroImg} alt="Tanvi Agarwal" className="about-photo" />
        </div>

        {/* Right-side content */}
        <div className="about-main">
          <div className="reveal" ref={headingRef}>
            <h2 className="about-heading">Hi, This Is Tanvi Agarwal</h2>
            <p className="about-bio">
              Passionate UI/UX designer focused on creating intuitive, user-centered
              digital experiences that blend functionality with visual appeal.
              Skilled in interface design, branding, and crafting seamless user
              journeys across web and mobile platforms. Strong eye for detail with
              a creative approach to problem-solving and storytelling through design.
            </p>
          </div>

          {/* Skills Marquee - inside the right column */}
          <div className="skills-marquee-section reveal" ref={marqueeRef}>
            <h3 className="about-col-label">SKILLS & TOOLS</h3>
            
            {/* Row 1 - scrolls left */}
            <div className="marquee-container">
              <div className="marquee-track">
                {[...skillsRow1, ...skillsRow1].map((skill, i) => (
                  <span key={i} className="marquee-item">
                    {skill}
                    <span className="marquee-separator">✦</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Row 2 - scrolls right */}
            <div className="marquee-container marquee-reverse">
              <div className="marquee-track">
                {[...skillsRow2, ...skillsRow2].map((skill, i) => (
                  <span key={i} className="marquee-item">
                    {skill}
                    <span className="marquee-separator">✦</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(About)
