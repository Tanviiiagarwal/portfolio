import { useState, useCallback, useEffect, useRef, memo, useMemo } from 'react'
import magazinePages from '../data/magazinePages.jsx'
import './Magazine.css'

/**
 * Magazine Component - A 3D page-flipping magazine/portfolio viewer
 * 
 * Book structure:
 * - Each "sheet" is a physical page that can flip
 * - Sheet has FRONT (right side before flip) and BACK (left side after flip)
 * - Page numbering: Sheet 0 front = page 1, Sheet 0 back = page 2
 * - When sheet 0 is flipped: you see page 2 (left) and page 3 (right)
 * 
 * Performance optimization:
 * - Only renders sheets within a window around the current position
 * - Lazy loads images with loading states
 * - Preloads adjacent pages for smooth flipping
 */

// Number of sheets to render on each side of current position
const RENDER_WINDOW = 3

// LocalStorage key for tracking if user has seen the magazine tutorial
const MAGAZINE_TUTORIAL_KEY = 'magazine_tutorial_seen'

// Check if this is the user's first time viewing the magazine
function isFirstTimeViewer() {
  try {
    return !localStorage.getItem(MAGAZINE_TUTORIAL_KEY)
  } catch {
    // localStorage might be unavailable (private browsing, etc.)
    return true
  }
}

// Mark that the user has seen the magazine tutorial
function markTutorialAsSeen() {
  try {
    localStorage.setItem(MAGAZINE_TUTORIAL_KEY, 'true')
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

// Track which images have been loaded globally
const loadedImages = new Set()

// Preload an image and track it
function preloadImage(src) {
  if (!src || loadedImages.has(src)) return
  const img = new Image()
  img.src = src
  img.onload = () => loadedImages.add(src)
}

// Lazy-loaded page image component with loading state
const LazyPageImage = memo(function LazyPageImage({ src, alt, priority = false }) {
  const [loaded, setLoaded] = useState(() => loadedImages.has(src))
  const imgRef = useRef(null)

  useEffect(() => {
    // Check if already loaded from cache
    if (loadedImages.has(src)) {
      setLoaded(true)
      return
    }

    const img = imgRef.current
    if (img && img.complete && img.naturalHeight !== 0) {
      loadedImages.add(src)
      setLoaded(true)
    }
  }, [src])

  const handleLoad = useCallback(() => {
    loadedImages.add(src)
    setLoaded(true)
  }, [src])

  if (!src) {
    return <div className="magazine-empty-page" />
  }

  return (
    <div className={`magazine-page-image-wrapper ${loaded ? 'loaded' : ''}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="magazine-page-image"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={handleLoad}
        fetchPriority={priority ? 'high' : 'auto'}
      />
      {!loaded && (
        <div className="magazine-page-skeleton">
          <div className="magazine-skeleton-shimmer" />
        </div>
      )}
    </div>
  )
})

// Single sheet component with front and back faces
const Sheet = memo(function Sheet({ 
  sheetIndex, 
  frontPageSrc,  // Image URL for right side (before flipping)
  backPageSrc,   // Image URL for left side (after flipping)
  frontPageAlt,
  backPageAlt,
  isFlipped, 
  isCurrent,
  isAdjacent,
  totalSheets,
  onSheetClick 
}) {
  // Flipped sheets go to left side, so they need higher z-index
  // Unflipped sheets stack with first on top
  const zIndex = isFlipped 
    ? 100 + sheetIndex  // Flipped pages: higher index = more on top (correct for left side)
    : totalSheets - sheetIndex  // Unflipped: lower index = more on top (correct for right side)
  
  // Determine loading priority
  const frontPriority = isCurrent || isAdjacent
  const backPriority = isCurrent || isAdjacent

  return (
    <div 
      className={`magazine-page ${isFlipped ? 'flipped' : ''} ${isCurrent ? 'current' : ''}`}
      style={{ 
        '--page-index': sheetIndex,
        '--z-index': zIndex,
      }}
      onClick={() => onSheetClick(sheetIndex)}
    >
      {/* Front face - visible on RIGHT side when NOT flipped */}
      <div className="page-face page-front">
        <div className="page-content">
          <LazyPageImage 
            src={frontPageSrc} 
            alt={frontPageAlt}
            priority={frontPriority}
          />
        </div>
        <div className="page-shadow" />
        <div className="page-corner-hint">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>
      
      {/* Back face - visible on LEFT side when flipped */}
      <div className="page-face page-back">
        <div className="page-content">
          <LazyPageImage 
            src={backPageSrc} 
            alt={backPageAlt}
            priority={backPriority}
          />
        </div>
        <div className="page-shadow" />
      </div>
    </div>
  )
})

function Magazine({ onClose, title = 'Travel & Food Magazine' }) {
  const pages = magazinePages
  
  // Check if user has seen the tutorial before
  const isFirstTime = useMemo(() => isFirstTimeViewer(), [])
  
  // currentSheet = which sheet is about to be flipped (0-indexed)
  // When currentSheet = 0: no sheets flipped, seeing page 1 on right
  // When currentSheet = 1: sheet 0 flipped, seeing page 2 (left) and page 3 (right)
  const [currentSheet, setCurrentSheet] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showCoverHint, setShowCoverHint] = useState(isFirstTime)
  const [showNavHint, setShowNavHint] = useState(false)
  const containerRef = useRef(null)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)

  // Total sheets = ceil(pages / 2) since each sheet holds 2 pages
  const totalSheets = Math.ceil(pages.length / 2)

  // Calculate which sheets should be rendered (virtualization)
  const visibleSheetRange = useMemo(() => {
    const start = Math.max(0, currentSheet - RENDER_WINDOW)
    const end = Math.min(totalSheets - 1, currentSheet + RENDER_WINDOW)
    return { start, end }
  }, [currentSheet, totalSheets])

  // Preload adjacent pages when current sheet changes
  useEffect(() => {
    // Preload next 2 sheets worth of images
    for (let i = 1; i <= 2; i++) {
      const nextSheet = currentSheet + i
      if (nextSheet < totalSheets) {
        const frontIdx = nextSheet * 2
        const backIdx = nextSheet * 2 + 1
        if (pages[frontIdx]) preloadImage(pages[frontIdx])
        if (pages[backIdx]) preloadImage(pages[backIdx])
      }

      const prevSheet = currentSheet - i
      if (prevSheet >= 0) {
        const frontIdx = prevSheet * 2
        const backIdx = prevSheet * 2 + 1
        if (pages[frontIdx]) preloadImage(pages[frontIdx])
        if (pages[backIdx]) preloadImage(pages[backIdx])
      }
    }
  }, [currentSheet, pages, totalSheets])

  const flipForward = useCallback(() => {
    if (isAnimating || currentSheet >= totalSheets) return
    setIsAnimating(true)
    
    // Hide cover hint and mark tutorial complete on first flip
    if (showCoverHint) {
      setShowCoverHint(false)
      markTutorialAsSeen()
    }
    
    // Hide nav hint and mark tutorial complete
    if (showNavHint) {
      setShowNavHint(false)
      markTutorialAsSeen()
    }
    
    // Show navigation hint when opening to first spread (sheet 0 -> 1), only for first-time viewers
    if (currentSheet === 0 && isFirstTime && !showNavHint) {
      setShowNavHint(true)
      // Auto-hide after 2 seconds
      setTimeout(() => {
        setShowNavHint(false)
        markTutorialAsSeen()
      }, 3000)
    }
    
    setCurrentSheet(prev => prev + 1)
    setTimeout(() => setIsAnimating(false), 600)
  }, [currentSheet, totalSheets, isAnimating, isFirstTime, showNavHint, showCoverHint])

  const flipBackward = useCallback(() => {
    if (isAnimating || currentSheet <= 0) return
    setIsAnimating(true)
    
    // Hide nav hint and mark tutorial complete on any backward flip
    if (showNavHint) {
      setShowNavHint(false)
      markTutorialAsSeen()
    }
    
    setCurrentSheet(prev => prev - 1)
    setTimeout(() => setIsAnimating(false), 600)
  }, [currentSheet, isAnimating, showNavHint])

  const goToSheet = useCallback((sheetIndex) => {
    if (isAnimating || sheetIndex === currentSheet) return
    if (sheetIndex < 0 || sheetIndex > totalSheets) return
    setIsAnimating(true)
    setCurrentSheet(sheetIndex)
    setTimeout(() => setIsAnimating(false), 600)
  }, [currentSheet, totalSheets, isAnimating])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        flipForward()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        flipBackward()
      } else if (e.key === 'Escape') {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [flipForward, flipBackward, onClose])

  // Touch/swipe support
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleTouchStart = (e) => {
      touchStartX.current = e.touches[0].clientX
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
      const touchEndX = e.changedTouches[0].clientX
      const touchEndY = e.changedTouches[0].clientY
      const deltaX = touchEndX - touchStartX.current
      const deltaY = touchEndY - touchStartY.current

      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX < 0) {
          flipForward()
        } else {
          flipBackward()
        }
      }
    }

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [flipForward, flipBackward])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Handle sheet clicks for flipping
  const handleSheetClick = useCallback((sheetIndex) => {
    if (sheetIndex < currentSheet) {
      // Clicking on flipped sheet (left side) - go back
      flipBackward()
    } else {
      // Clicking on current or unflipped sheet (right side) - go forward
      flipForward()
    }
  }, [currentSheet, flipForward, flipBackward])

  // Build sheets - only render sheets within the visible window
  const sheetElements = useMemo(() => {
    const elements = []
    
    for (let sheetIdx = visibleSheetRange.start; sheetIdx <= visibleSheetRange.end; sheetIdx++) {
      const frontPageIdx = sheetIdx * 2      // Page shown on right (before flip)
      const backPageIdx = sheetIdx * 2 + 1   // Page shown on left (after flip)
      
      const isFlipped = sheetIdx < currentSheet
      const isCurrent = sheetIdx === currentSheet
      const isAdjacent = Math.abs(sheetIdx - currentSheet) === 1

      elements.push(
        <Sheet
          key={sheetIdx}
          sheetIndex={sheetIdx}
          frontPageSrc={pages[frontPageIdx]}
          backPageSrc={pages[backPageIdx]}
          frontPageAlt={frontPageIdx === 0 ? 'Cover' : `Page ${frontPageIdx}`}
          backPageAlt={`Page ${backPageIdx}`}
          isFlipped={isFlipped}
          isCurrent={isCurrent}
          isAdjacent={isAdjacent}
          totalSheets={totalSheets}
          onSheetClick={handleSheetClick}
        />
      )
    }
    
    return elements
  }, [visibleSheetRange, currentSheet, pages, totalSheets, handleSheetClick])

  // Calculate which pages are currently visible
  // Left page: back of last flipped sheet (if any)
  // Right page: front of current sheet (if any)
  const leftPageNum = currentSheet > 0 ? currentSheet * 2 : null
  const rightPageNum = currentSheet < totalSheets ? currentSheet * 2 + 1 : null
  
  const pageIndicator = leftPageNum && rightPageNum 
    ? `${leftPageNum}-${rightPageNum}`
    : leftPageNum 
      ? `${leftPageNum}` 
      : rightPageNum 
        ? `${rightPageNum}` 
        : ''

  // Is the book in "closed" state (showing only the cover)?
  const isClosed = currentSheet === 0

  return (
    <div className="magazine-overlay">
      <div className="magazine-backdrop" onClick={onClose} />
      
      {/* Header */}
      <div className="magazine-header">
        <h2 className="magazine-title">{title}</h2>
        <div className="magazine-page-indicator">
          {pageIndicator} / {pages.length}
        </div>
        <button className="magazine-close" onClick={onClose} aria-label="Close magazine">
          ✕
        </button>
      </div>

      {/* Book container */}
      <div className="magazine-container" ref={containerRef}>
        <div className={`magazine-book ${isClosed ? 'closed' : ''}`}>
          {/* Book spine/binding */}
          <div className="book-spine" />
          
          {/* Sheets */}
          <div className="book-pages">
            {sheetElements}
          </div>

          {/* Cover hint - only shows when book is closed */}
          {isClosed && showCoverHint && (
            <div className="cover-hint">
              <div className="cover-hint-content">
                <div className="cover-hint-hand">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 1.5a.75.75 0 0 1 .75.75V4.5a.75.75 0 0 1-1.5 0V2.25A.75.75 0 0 1 12 1.5Zm0 15a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0v-2.25a.75.75 0 0 1 .75-.75ZM4.5 12a.75.75 0 0 1-.75.75H1.5a.75.75 0 0 1 0-1.5h2.25a.75.75 0 0 1 .75.75Zm15 0a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5h-2.25a.75.75 0 0 1-.75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0Z"/>
                  </svg>
                </div>
                <span className="cover-hint-text">Tap to Open</span>
              </div>
            </div>
          )}

          {/* Navigation hints - shows on first spread after cover */}
          {showNavHint && currentSheet === 1 && (
            <>
              {/* Left page hint - go back */}
              <div className="nav-hint nav-hint-left">
                <div className="nav-hint-content">
                  <div className="nav-hint-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </div>
                  <span className="nav-hint-text">Previous</span>
                </div>
              </div>

              {/* Right page hint - go forward */}
              <div className="nav-hint nav-hint-right">
                <div className="nav-hint-content">
                  <div className="nav-hint-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                  <span className="nav-hint-text">Next</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="magazine-nav">
        <button 
          className="magazine-nav-btn prev"
          onClick={flipBackward}
          disabled={currentSheet === 0 || isAnimating}
          aria-label="Previous page"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Page dots - one for each position (including start and end) */}
        <div className="magazine-dots">
          {Array.from({ length: totalSheets + 1 }, (_, i) => (
            <button
              key={i}
              className={`magazine-dot ${i === currentSheet ? 'active' : ''}`}
              onClick={() => goToSheet(i)}
              aria-label={`Go to position ${i}`}
            />
          ))}
        </div>

        <button 
          className="magazine-nav-btn next"
          onClick={flipForward}
          disabled={currentSheet === totalSheets || isAnimating}
          aria-label="Next page"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Instructions hint */}
      <div className="magazine-hint">
        <span>Use arrow keys, swipe, or click page edges to navigate</span>
      </div>
    </div>
  )
}

export default memo(Magazine)
