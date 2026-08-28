import { useCallback, useRef, memo } from 'react'
import projects from '../data/projects'
import graphicsProjects from '../data/graphicsProjects'
import magazineCover from '../assets/Magazine/0.jpg'
import './Projects.css'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'

// Preload first few slides of a project on hover
const preloadedProjects = new Set()

function preloadProjectImages(project) {
  if (preloadedProjects.has(project.id)) return
  preloadedProjects.add(project.id)
  
  // Preload first 3 slides for faster modal opening
  const slidesToPreload = project.slides.slice(0, 3)
  slidesToPreload.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

function Projects({ onProjectClick, onMagazineClick }) {
  const uiuxLabelRef = useScrollReveal()
  const uiuxGridRef = useStaggerReveal()
  const graphicsLabelRef = useScrollReveal()
  const graphicsGridRef = useStaggerReveal()
  const magazineRef = useScrollReveal()
  const hoverTimeoutRef = useRef(null)

  const handleClick = useCallback((project) => {
    if (project.slides.length > 0) {
      // Clear any pending preload timeout
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
        hoverTimeoutRef.current = null
      }
      onProjectClick(project)
    }
  }, [onProjectClick])

  const handleKeyDown = useCallback((e, project) => {
    if (e.key === 'Enter' && project.slides.length > 0) onProjectClick(project)
  }, [onProjectClick])

  // Preload images on hover with a small delay to avoid unnecessary loads
  const handleMouseEnter = useCallback((project) => {
    hoverTimeoutRef.current = setTimeout(() => {
      preloadProjectImages(project)
    }, 150) // 150ms delay to avoid preloading on quick mouse passes
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }, [])

  return (
    <section className="projects-section" id="projects">
      {/* Section label */}
      <div className="projects-header">
        <span className="section-title-label">Projects</span>
      </div>

      {/* Content */}
      <div className="projects-categories">
        {/* UI/UX Projects */}
        <div className="projects-category">
          <div className="reveal" ref={uiuxLabelRef}>
            <h3 className="projects-category-label">UI/UX PROJECTS</h3>
            <p className="projects-category-desc">
              Dive into a curated selection of my digital product designs, where research
              and user-centric strategy take center stage. From mobile interfaces to smart
              wearable ecosystems, these case studies highlight my end-to-end design process.
              Explore how I transform wireframes into polished, functional realities.
            </p>
          </div>

          {/* Grid */}
          <div className="projects-grid stagger-children" ref={uiuxGridRef}>
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => handleClick(project)}
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => handleKeyDown(e, project)}
              >
                <div className="project-img-wrap">
                  {project.thumbnail && (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="project-img"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <h4 className="project-title">{project.title}</h4>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Graphics Projects */}
        <div className="projects-category">
          <div className="reveal" ref={graphicsLabelRef}>
            <h3 className="projects-category-label">GRAPHICS PROJECTS</h3>
            <p className="projects-category-desc">
              Beyond the grid of digital interfaces lies my passion for raw visual storytelling.
              This section showcases my work in branding, typography, and marketing assets that
              give businesses a distinct visual voice. Click through to explore my creative
              experiments in graphic design.
            </p>
          </div>

          {/* Grid */}
          <div className="projects-grid stagger-children" ref={graphicsGridRef}>
            {graphicsProjects.map((project) => (
              <div
                key={project.id}
                className="project-card"
                onClick={() => handleClick(project)}
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => handleKeyDown(e, project)}
              >
                <div className="project-img-wrap">
                  {project.thumbnail && (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="project-img"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <h4 className="project-title">{project.title}</h4>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Magazine Showcase */}
        <div className="magazine-showcase reveal" ref={magazineRef}>
          <div className="magazine-showcase-content">
            <span className="projects-category-label">FEATURED COLLECTION</span>
            <h3 className="magazine-showcase-title">Travel & Food Magazine</h3>
            <p className="magazine-showcase-desc">
              A 106-page editorial design exploring the world through travel and culinary 
              experiences — featuring stunning photography, immersive storytelling, and 
              beautiful layouts. Experience it as an interactive flip-book.
            </p>
            <button 
              className="magazine-showcase-btn"
              onClick={onMagazineClick}
              aria-label="Open Portfolio Magazine"
            >
              <span className="magazine-btn-text">Open Magazine</span>
              <span className="magazine-btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z" />
                  <path d="M12 6v8" />
                  <path d="M9 11l3 3 3-3" />
                </svg>
              </span>
            </button>
          </div>
          <div className="magazine-showcase-preview" onClick={onMagazineClick}>
            <div className="magazine-cover-wrap">
              <img 
                src={magazineCover} 
                alt="Portfolio Magazine Cover" 
                className="magazine-cover-img"
                loading="lazy"
              />
              <div className="magazine-cover-shine" />
            </div>
            <div className="magazine-page-hint">
              <span>106 pages</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(Projects)
