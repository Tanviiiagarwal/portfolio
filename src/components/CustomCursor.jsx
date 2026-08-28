import { useEffect, useRef, memo } from 'react'
import './CustomCursor.css'

function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    let mouseX = 0
    let mouseY = 0
    let trailX = 0
    let trailY = 0
    let rafId

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`
    }

    // Smooth trail follows with lerp
    const animate = () => {
      trailX += (mouseX - trailX) * 0.15
      trailY += (mouseY - trailY) * 0.15
      trail.style.transform = `translate(${trailX - 18}px, ${trailY - 18}px)`
      rafId = requestAnimationFrame(animate)
    }

    // Use event delegation instead of attaching to every element
    const onMouseOver = (e) => {
      const target = e.target.closest('a, button, .project-card, [role="button"]')
      if (target) {
        trail.classList.add('cursor-hover')
      }
    }

    const onMouseOut = (e) => {
      const target = e.target.closest('a, button, .project-card, [role="button"]')
      if (target) {
        // Check if we're leaving to a non-interactive element
        const related = e.relatedTarget
        if (!related || !related.closest('a, button, .project-card, [role="button"]')) {
          trail.classList.remove('cursor-hover')
        }
      }
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })
    document.addEventListener('mouseout', onMouseOut, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />
      <div className="custom-cursor-trail" ref={trailRef} />
    </>
  )
}

export default memo(CustomCursor)
