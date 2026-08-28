import { useRef, useEffect, memo } from 'react'
import './Hero.css'

function Hero({ onMagazineClick }) {
  const titleRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return

    const fitText = () => {
      const container = el.parentElement
      const containerWidth = container.clientWidth
      container.style.overflow = 'visible'
      el.style.display = 'inline-block'
      el.style.width = 'auto'
      el.style.fontSize = '10vw'
      const textWidth = el.scrollWidth
      const scale = containerWidth / textWidth
      el.style.fontSize = `${10 * scale}vw`
      el.style.display = ''
      el.style.width = '100%'
      container.style.overflow = 'hidden'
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

  // Magnetic hover effect on nav links
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const links = nav.querySelectorAll('.hero-nav-link')

    const handleMouseMove = (e, link) => {
      const rect = link.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      link.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`
    }

    const handleMouseLeave = (link) => {
      link.style.transform = 'translate(0, 0)'
    }

    const listeners = []
    links.forEach((link) => {
      const moveHandler = (e) => handleMouseMove(e, link)
      const leaveHandler = () => handleMouseLeave(link)
      link.addEventListener('mousemove', moveHandler, { passive: true })
      link.addEventListener('mouseleave', leaveHandler)
      listeners.push({ link, moveHandler, leaveHandler })
    })

    return () => {
      listeners.forEach(({ link, moveHandler, leaveHandler }) => {
        link.removeEventListener('mousemove', moveHandler)
        link.removeEventListener('mouseleave', leaveHandler)
      })
    }
  }, [])

  return (
    <section className="hero-section" id="home">
      {/* Nav links — top right */}
      <nav className="hero-nav hero-anim-nav" ref={navRef}>
        <a href="#about" className="hero-nav-link">About</a>
        <a href="#projects" className="hero-nav-link">Projects</a>
        <button 
          className="hero-nav-link hero-magazine-btn"
          onClick={onMagazineClick}
        >
          Magazine
        </button>
        <a href="#contact" className="hero-nav-link">Contact</a>
      </nav>

      {/* Giant title — vertically centered */}
      <div className="hero-title-wrap">
        <h1 className="hero-title hero-anim-title" ref={titleRef}>PORTFOLIO</h1>
      </div>

      {/* Bottom info — two columns */}
      <div className="hero-bottom">
        <div className="hero-bottom-left hero-anim-bottom-left">
          {/* <h2 className="hero-name">Tanvi Agarwal</h2> */}
          <span className="hero-role">UI/UX Designer</span>
        </div>
        <div className="hero-bottom-right hero-anim-bottom-right">
          <p className="hero-quote">"I Believe in choosing Curiosity over Perfection"</p>
          <span className="hero-tags">UI/UX • Brand Identity • Visual Design</span>
        </div>
      </div>
    </section>
  )
}

export default memo(Hero)
