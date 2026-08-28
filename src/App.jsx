import { useState, lazy, Suspense } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import StarConstellation from './components/StarConstellation'
import BackToTop from './components/BackToTop'
import './App.css'

const ProjectModal = lazy(() => import('./components/ProjectModal'))
const Magazine = lazy(() => import('./components/Magazine'))

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [showMagazine, setShowMagazine] = useState(false)

  return (
    <div className="app">
      <StarConstellation />
      <CustomCursor />
      <ScrollProgress />
      <BackToTop />
      <Hero onMagazineClick={() => setShowMagazine(true)} />
      <About />
      <Projects 
        onProjectClick={setActiveProject} 
        onMagazineClick={() => setShowMagazine(true)}
      />
      <Footer />
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </Suspense>
      )}
      {showMagazine && (
        <Suspense fallback={null}>
          <Magazine
            onClose={() => setShowMagazine(false)}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
