import { useRef, useEffect, memo } from 'react'
import './Footer.css'
import emailLogo from '../assets/Contact logos/Email.png'
import phoneLogo from '../assets/Contact logos/Phone.png'
import behanceLogo from '../assets/Contact logos/Behance.png'
import linkedinLogo from '../assets/Contact logos/Linkedin.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

function Footer() {
  const nameRef = useRef(null)
  const topRef = useScrollReveal()
  const nameWrapRef = useScrollReveal({ threshold: 0.05 })

  useEffect(() => {
    const el = nameRef.current
    if (!el) return

    const fitText = () => {
      const container = el.parentElement
      const containerWidth = container.clientWidth
      el.style.fontSize = '10vw'
      const scale = containerWidth / el.scrollWidth
      el.style.fontSize = `${10 * scale}vw`
    }

    fitText()

    let resizeTimer
    const debouncedFit = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(fitText, 100)
    }

    window.addEventListener('resize', debouncedFit)
    return () => {
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', debouncedFit)
    }
  }, [])

  return (
    <footer className="site-footer" id="contact">
      {/* Top section */}
      <div className="footer-top reveal" ref={topRef}>
        <div className="footer-left">
          <p className="footer-cta">Liked what you see?</p>
          <span className="footer-contact-label">CONTACT ME</span>
        </div>

        <div className="footer-contact">
          <div className="footer-contact-list">
            <a href="mailto:tanviagarwal.402@gmail.com" className="footer-contact-item">
              <img src={emailLogo} alt="Email" className="footer-contact-icon" loading="lazy" />
              <span className="footer-contact-text">tanviagarwal.402@gmail.com</span>
            </a>
            <a href="tel:+919515755772" className="footer-contact-item">
              <img src={phoneLogo} alt="Phone" className="footer-contact-icon" loading="lazy" />
              <span className="footer-contact-text">+91 9515755772</span>
            </a>
            <a
              href="https://www.behance.net/tanviagarwal19"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
            >
              <img src={behanceLogo} alt="Behance" className="footer-contact-icon" loading="lazy" />
              <span className="footer-contact-text">behance.net/tanviagarwal19</span>
            </a>
            <a
              href="https://www.linkedin.com/in/tanvi-agarwal-128603295"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
            >
              <img src={linkedinLogo} alt="LinkedIn" className="footer-contact-icon" loading="lazy" />
              <span className="footer-contact-text">linkedin.com/in/tanvi-agarwal-128603295</span>
            </a>
          </div>
        </div>
      </div>

      {/* Big name */}
      <div className="footer-name-wrap reveal-scale" ref={nameWrapRef}>
        <h2 className="footer-name" ref={nameRef}>TANVI AGARWAL</h2>
      </div>
    </footer>
  )
}

export default memo(Footer)
