import { useState, useEffect, useRef, useCallback, memo } from 'react'
import './BackToTop.css'

function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    let ticking = false
    const threshold = window.innerHeight * 0.8

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setVisible(window.scrollY > threshold)
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!expanded) return

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setExpanded(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [expanded])

  const scrollTo = useCallback((id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    setExpanded(false)
  }, [])

  return (
    <div className={`radial-nav ${visible ? 'visible' : ''}`} ref={menuRef}>
      {/* Items arranged in left semi-circle */}
      <button
        className={`radial-item ${expanded ? 'open' : ''}`}
        style={{ '--angle': '-45deg', '--delay': '0s' }}
        onClick={() => scrollTo('home')}
        aria-label="Home"
      >
        <span className="radial-tooltip">Home</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </button>

      <button
        className={`radial-item ${expanded ? 'open' : ''}`}
        style={{ '--angle': '-100deg', '--delay': '0.05s' }}
        onClick={() => scrollTo('about')}
        aria-label="About"
      >
        <span className="radial-tooltip">About</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </button>

      <button
        className={`radial-item ${expanded ? 'open' : ''}`}
        style={{ '--angle': '-155deg', '--delay': '0.1s' }}
        onClick={() => scrollTo('projects')}
        aria-label="Projects"
      >
        <span className="radial-tooltip">Projects</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      </button>

      <button
        className={`radial-item ${expanded ? 'open' : ''}`}
        style={{ '--angle': '-210deg', '--delay': '0.15s' }}
        onClick={() => scrollTo('contact')}
        aria-label="Contact"
      >
        <span className="radial-tooltip">Contact</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      </button>

      {/* Main button */}
      <button
        className={`radial-btn ${expanded ? 'active' : ''}`}
        onClick={() => setExpanded(!expanded)}
        aria-label="Navigation"
      >
        {expanded ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="6" x2="20" y2="6"/>
            <line x1="4" y1="12" x2="20" y2="12"/>
            <line x1="4" y1="18" x2="20" y2="18"/>
          </svg>
        )}
      </button>
    </div>
  )
}

export default memo(BackToTop)
