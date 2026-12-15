import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Statistics from './components/Statistics'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function PortfolioPage({ darkMode, toggleDarkMode }) {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#101820] dark:bg-[#0B1117] dark:text-[#F5F5F5] transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main>
        <Hero />
        <About />
        <Statistics />
        <Experience />
        <Skills />
        <Achievements />
        <Certifications />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('fso_theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1250)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('fso_theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('fso_theme', 'light')
    }
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode((prev) => !prev)

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LoadingScreen isLoading={isLoading} />
        <Routes>
          <Route
            path="*"
            element={<PortfolioPage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
