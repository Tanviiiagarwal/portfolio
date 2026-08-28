import { useEffect, useRef, memo } from 'react'
import './ScrollProgress.css'

function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
        bar.style.width = `${scrolled}%`
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="scroll-progress">
      <div className="scroll-progress-bar" ref={barRef} />
    </div>
  )
}

export default memo(ScrollProgress)
