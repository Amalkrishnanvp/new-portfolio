import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  // Apply dark class to <html>
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  const handleSelectProject = (project) => {
    setSelectedProject(project)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white transition-colors duration-300">
      <Navbar dark={dark} setDark={setDark} />

      {selectedProject ? (
        <div className="pt-14">
          <ProjectDetail
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
          />
        </div>
      ) : (
        <>
          <Hero />
          <div className="max-w-4xl mx-auto px-6">
            <hr className="border-zinc-100 dark:border-zinc-900" />
          </div>
          <Skills />
          <div className="max-w-4xl mx-auto px-6">
            <hr className="border-zinc-100 dark:border-zinc-900" />
          </div>
          <Experience />
          <div className="max-w-4xl mx-auto px-6">
            <hr className="border-zinc-100 dark:border-zinc-900" />
          </div>
          <Projects onSelect={handleSelectProject} />
          <Footer />
        </>
      )}
    </div>
  )
}
