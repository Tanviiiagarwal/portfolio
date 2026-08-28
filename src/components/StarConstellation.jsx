import { useEffect, useRef, memo } from 'react'
import './StarConstellation.css'

// All 12 Zodiac constellation patterns with accurate star positions
const CONSTELLATIONS = [
  {
    name: 'Aries',
    x: 0.02,
    y: 0.01,
    scale: 0.16,
    stars: [
      { x: 0, y: 0.6 },
      { x: 0.25, y: 0.4 },
      { x: 0.55, y: 0.2 },
      { x: 0.85, y: 0 },
    ],
    lines: [[0, 1], [1, 2], [2, 3]],
  },
  {
    name: 'Scorpio2',
    x: 0.25,
    y: 0.04,
    scale: 0.18,
    stars: [
      { x: 0.3, y: 0 },
      { x: 0.25, y: 0.2 },
      { x: 0.2, y: 0.4 },
      { x: 0.25, y: 0.55 },
      { x: 0.35, y: 0.7 },
      { x: 0.5, y: 0.8 },
      { x: 0.65, y: 0.85 },
      { x: 0.8, y: 0.8 },
      { x: 0.9, y: 0.7 },
      { x: 0.85, y: 0.6 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]],
  },
  {
    name: 'Taurus',
    x: 0.72,
    y: 0.05,
    scale: 0.2,
    stars: [
      { x: 0, y: 0.7 },
      { x: 0.2, y: 0.55 },
      { x: 0.4, y: 0.4 },
      { x: 0.25, y: 0.15 },
      { x: 0.7, y: 0 },
      { x: 0.55, y: 0.2 },
      { x: 0.15, y: 0.75 },
      { x: 0.3, y: 0.7 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [2, 5], [5, 4], [0, 6], [6, 7]],
  },
  {
    name: 'Gemini',
    x: 0.03,
    y: 0.14,
    scale: 0.17,
    stars: [
      { x: 0.2, y: 0 },
      { x: 0.7, y: 0.05 },
      { x: 0.15, y: 0.3 },
      { x: 0.65, y: 0.28 },
      { x: 0.2, y: 0.55 },
      { x: 0.6, y: 0.5 },
      { x: 0.25, y: 0.8 },
      { x: 0.55, y: 0.75 },
      { x: 0.3, y: 1 },
      { x: 0.5, y: 0.95 },
    ],
    lines: [[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [3, 5], [5, 7], [7, 9], [8, 9]],
  },
  {
    name: 'Cancer',
    x: 0.76,
    y: 0.13,
    scale: 0.14,
    stars: [
      { x: 0.5, y: 0.4 },
      { x: 0.1, y: 0 },
      { x: 0.9, y: 0.1 },
      { x: 0.2, y: 0.85 },
      { x: 0.8, y: 0.9 },
    ],
    lines: [[1, 0], [2, 0], [0, 3], [0, 4]],
  },
  {
    name: 'Leo',
    x: 0.68,
    y: 0.27,
    scale: 0.22,
    stars: [
      { x: 0, y: 0.55 },
      { x: 0.1, y: 0.35 },
      { x: 0.2, y: 0.15 },
      { x: 0.35, y: 0.05 },
      { x: 0.4, y: 0.2 },
      { x: 0.3, y: 0.4 },
      { x: 0.6, y: 0.45 },
      { x: 0.8, y: 0.5 },
      { x: 0.95, y: 0.65 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 7], [7, 8]],
  },
  {
    name: 'Virgo',
    x: 0.01,
    y: 0.3,
    scale: 0.18,
    stars: [
      { x: 0.45, y: 0 },
      { x: 0.4, y: 0.25 },
      { x: 0.35, y: 0.5 },
      { x: 0.2, y: 0.7 },
      { x: 0.55, y: 0.65 },
      { x: 0.1, y: 0.9 },
      { x: 0.7, y: 0.8 },
      { x: 0.85, y: 0.95 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6], [6, 7]],
  },
  {
    name: 'Libra',
    x: 0.78,
    y: 0.36,
    scale: 0.16,
    stars: [
      { x: 0.5, y: 0 },
      { x: 0.2, y: 0.35 },
      { x: 0.8, y: 0.35 },
      { x: 0.1, y: 0.7 },
      { x: 0.5, y: 0.55 },
      { x: 0.9, y: 0.7 },
    ],
    lines: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5]],
  },
  {
    name: 'Scorpio',
    x: 0.01,
    y: 0.22,
    scale: 0.16,
    stars: [
      { x: 0.3, y: 0 },
      { x: 0.25, y: 0.2 },
      { x: 0.2, y: 0.4 },
      { x: 0.25, y: 0.55 },
      { x: 0.35, y: 0.7 },
      { x: 0.5, y: 0.8 },
      { x: 0.65, y: 0.85 },
      { x: 0.8, y: 0.8 },
      { x: 0.9, y: 0.7 },
      { x: 0.85, y: 0.6 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]],
  },
  {
    name: 'Sagittarius',
    x: 0.01,
    y: 0.60,
    scale: 0.18,
    stars: [
      { x: 0.3, y: 0.2 },
      { x: 0.4, y: 0.35 },
      { x: 0.5, y: 0.5 },
      { x: 0.35, y: 0.6 },
      { x: 0.6, y: 0.6 },
      { x: 0.3, y: 0.8 },
      { x: 0.65, y: 0.8 },
      { x: 0.5, y: 0.9 },
      { x: 0.7, y: 0.4 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 7], [4, 8]],
  },
  {
    name: 'Capricorn',
    x: 0.02,
    y: 0.48,
    scale: 0.16,
    stars: [
      { x: 0.1, y: 0.2 },
      { x: 0.3, y: 0 },
      { x: 0.6, y: 0.1 },
      { x: 0.85, y: 0.3 },
      { x: 0.9, y: 0.55 },
      { x: 0.75, y: 0.75 },
      { x: 0.5, y: 0.85 },
      { x: 0.25, y: 0.7 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]],
  },
  {
    name: 'Aquarius',
    x: 0.75,
    y: 0.55,
    scale: 0.2,
    stars: [
      { x: 0.15, y: 0 },
      { x: 0.3, y: 0.15 },
      { x: 0.2, y: 0.3 },
      { x: 0.4, y: 0.35 },
      { x: 0.3, y: 0.5 },
      { x: 0.5, y: 0.55 },
      { x: 0.55, y: 0.7 },
      { x: 0.7, y: 0.8 },
      { x: 0.85, y: 0.9 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]],
  },
  {
    name: 'Pisces',
    x: 0.01,
    y: 0.72,
    scale: 0.18,
    stars: [
      { x: 0.1, y: 0.1 },
      { x: 0.25, y: 0.2 },
      { x: 0.4, y: 0.3 },
      { x: 0.5, y: 0.45 },
      { x: 0.6, y: 0.35 },
      { x: 0.75, y: 0.25 },
      { x: 0.9, y: 0.15 },
      { x: 0.5, y: 0.6 },
      { x: 0.45, y: 0.8 },
      { x: 0.5, y: 0.95 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [3, 7], [7, 8], [8, 9]],
  },
  {
    name: 'Ophiuchus',
    x: 0.7,
    y: 0.83,
    scale: 0.18,
    stars: [
      { x: 0.5, y: 0 },
      { x: 0.3, y: 0.25 },
      { x: 0.7, y: 0.25 },
      { x: 0.2, y: 0.5 },
      { x: 0.8, y: 0.5 },
      { x: 0.3, y: 0.75 },
      { x: 0.7, y: 0.75 },
      { x: 0.5, y: 0.95 },
    ],
    lines: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 7]],
  },
  {
    name: 'Orion',
    x: 0.22,
    y: 0.88,
    scale: 0.18,
    stars: [
      { x: 0.1, y: 0 },
      { x: 0.7, y: 0.05 },
      { x: 0.3, y: 0.4 },
      { x: 0.45, y: 0.42 },
      { x: 0.6, y: 0.44 },
      { x: 0.15, y: 0.85 },
      { x: 0.65, y: 0.9 },
    ],
    lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]],
  },
  {
    name: 'Cassiopeia',
    x: 0.70,
    y: 0.95,
    scale: 0.2,
    stars: [
      { x: 0, y: 0.3 },
      { x: 0.25, y: 0 },
      { x: 0.5, y: 0.25 },
      { x: 0.75, y: 0 },
      { x: 1, y: 0.35 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
]

function StarConstellation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    let animationId
    let ambientStars = []
    let isVisible = true

    const getPageHeight = () => {
      const appEl = canvas.parentElement
      return appEl ? appEl.scrollHeight : document.documentElement.scrollHeight
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = window.innerWidth
      const h = getPageHeight()
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createAmbientStars(w, h)
    }

    const createAmbientStars = (w, h) => {
      ambientStars = []
      const viewportH = window.innerHeight
      const pages = h / viewportH
      // Reduced count for performance — 40 per viewport instead of 60
      const count = Math.floor(pages * 40)
      for (let i = 0; i < count; i++) {
        ambientStars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: 0.4 + Math.random() * 1,
          opacity: 0.15 + Math.random() * 0.4,
          twinkleSpeed: 0.002 + Math.random() * 0.006,
          twinklePhase: Math.random() * Math.PI * 2,
        })
      }
    }

    const drawAmbientStars = (time) => {
      // Only draw stars visible in the current viewport range (+buffer)
      const scrollY = window.scrollY
      const viewH = window.innerHeight
      const top = scrollY - 200
      const bottom = scrollY + viewH + 200

      for (const star of ambientStars) {
        if (star.y < top || star.y > bottom) continue
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase)
        const opacity = star.opacity * (0.5 + 0.5 * twinkle)
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
        ctx.fill()
      }
    }

    const drawConstellations = (time, w, h) => {
      const scrollY = window.scrollY
      const viewH = window.innerHeight
      const top = scrollY - 400
      const bottom = scrollY + viewH + 400

      for (const constellation of CONSTELLATIONS) {
        const oy = constellation.y * h
        const sh = constellation.scale * 1.5 * w
        // Skip constellations completely out of viewport
        if (oy + sh < top || oy > bottom) continue

        const ox = constellation.x * w
        const sw = constellation.scale * 1.5 * w

        const positions = constellation.stars.map((s) => ({
          x: ox + s.x * sw,
          y: oy + s.y * sh,
        }))

        // Draw connecting lines
        ctx.lineWidth = 1.2
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
        ctx.beginPath()
        for (const [a, b] of constellation.lines) {
          ctx.moveTo(positions[a].x, positions[a].y)
          ctx.lineTo(positions[b].x, positions[b].y)
        }
        ctx.stroke()

        // Draw stars
        for (let i = 0; i < positions.length; i++) {
          const pos = positions[i]
          const isMain = i === 0
          const baseSize = isMain ? 3 : 1.8
          const baseOpacity = isMain ? 1 : 0.75

          const twinkle = Math.sin(time * 0.003 + i * 1.7 + constellation.x * 12)
          const opacity = baseOpacity * (0.7 + 0.3 * twinkle)

          // Glow for main stars
          if (isMain) {
            ctx.beginPath()
            ctx.arc(pos.x, pos.y, 9, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.1})`
            ctx.fill()
          }

          ctx.beginPath()
          ctx.arc(pos.x, pos.y, baseSize + 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.05})`
          ctx.fill()

          ctx.beginPath()
          ctx.arc(pos.x, pos.y, baseSize, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
          ctx.fill()
        }
      }
    }

    const animate = (time) => {
      if (!isVisible) {
        animationId = requestAnimationFrame(animate)
        return
      }
      const w = canvas.width / (Math.min(window.devicePixelRatio || 1, 2))
      const h = canvas.height / (Math.min(window.devicePixelRatio || 1, 2))
      ctx.clearRect(0, 0, w, h)
      drawAmbientStars(time)
      drawConstellations(time, w, h)
      animationId = requestAnimationFrame(animate)
    }

    // Pause when tab is hidden
    const handleVisibility = () => {
      isVisible = !document.hidden
    }
    document.addEventListener('visibilitychange', handleVisibility)

    resize()
    animationId = requestAnimationFrame(animate)

    // Debounced resize
    let resizeTimer
    const debouncedResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(resize, 150)
    }
    window.addEventListener('resize', debouncedResize)

    // Watch for page height changes (images loading etc)
    const resizeObserver = new ResizeObserver(() => {
      debouncedResize()
    })
    resizeObserver.observe(document.body)

    return () => {
      cancelAnimationFrame(animationId)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', debouncedResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      resizeObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="star-constellation" aria-hidden="true" />
}

export default memo(StarConstellation)
