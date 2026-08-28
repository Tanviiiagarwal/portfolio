import { useEffect, useRef, useState, useCallback, memo } from 'react'
import './ProjectModal.css'

// Track across re-renders if user has ever scrolled a modal
let hasEverScrolled = false

// Progressive image component with loading state
const ProgressiveImage = memo(function ProgressiveImage({ src, alt, index, onLoad }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    // Check if image is already cached
    const img = imgRef.current
    if (img && img.complete && img.naturalHeight !== 0) {
      setLoaded(true)
      onLoad?.()
    }
  }, [onLoad])

  const handleLoad = useCallback(() => {
    setLoaded(true)
    onLoad?.()
  }, [onLoad])

  return (
    <div className={`project-modal-slide-wrapper ${loaded ? 'loaded' : ''}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="project-modal-slide"
        loading={index < 3 ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={handleLoad}
        fetchPriority={index === 0 ? 'high' : 'auto'}
      />
      {!loaded && (
        <div className="slide-skeleton">
          <div className="slide-skeleton-shimmer" />
        </div>
      )}
    </div>
  )
})

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null)
  const [showScrollHint, setShowScrollHint] = useState(!hasEverScrolled)
  const [firstImageLoaded, setFirstImageLoaded] = useState(false)

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Reset state and scroll when project changes
  useEffect(() => {
    const container = modalRef.current
    if (!container) return

    container.scrollTop = 0
    setShowScrollHint(!hasEverScrolled)
    setFirstImageLoaded(false)

    const onScroll = () => {
      if (container.scrollTop > 30) {
        hasEverScrolled = true
        setShowScrollHint(false)
      }
    }

    container.addEventListener('scroll', onScroll, { passive: true })
    return () => container.removeEventListener('scroll', onScroll)
  }, [project])

  const handleWheel = useCallback((e) => {
    if (modalRef.current) {
      modalRef.current.scrollTop += e.deltaY
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  // Click backdrop to close
  const handleBackdropClick = useCallback((e) => {
    if (e.target.classList.contains('project-modal-backdrop')) {
      onClose()
    }
  }, [onClose])

  const handleFirstImageLoad = useCallback(() => {
    setFirstImageLoaded(true)
  }, [])

  if (!project) return null

  return (
    <div className="project-modal-overlay" onWheel={handleWheel} onClick={handleBackdropClick}>
      <div className="project-modal-backdrop" />
      <button className="project-modal-close" onClick={onClose} aria-label="Close project">
        ✕
      </button>
      
      {/* Loading indicator for initial load */}
      {!firstImageLoaded && (
        <div className="modal-loading-indicator">
          <div className="modal-spinner" />
          <span>Loading {project.title}...</span>
        </div>
      )}

      <div 
        className={`project-modal-container ${firstImageLoaded ? 'ready' : ''}`} 
        ref={modalRef}
      >
        <div className="project-modal-content">
          {project.slides.map((slide, index) => (
            <ProgressiveImage
              key={`${project.id}-${index}`}
              src={slide}
              alt={`${project.title} - Slide ${index + 1}`}
              index={index}
              onLoad={index === 0 ? handleFirstImageLoad : undefined}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className={`modal-scroll-hint ${showScrollHint && firstImageLoaded ? '' : 'hidden'}`}>
        <span className="modal-scroll-hint-text">Scroll to explore</span>
        <div className="modal-scroll-hint-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
