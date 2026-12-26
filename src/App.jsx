import React, { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { portfolioConfig } from './data/portfolioConfig'
import { Preloader, ScrollProgressBar } from './components/ui/MotionPrimitives'
import { BackgroundScene } from './components/visuals/BackgroundScene'
import { CinematicIntro } from './components/CinematicIntro'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { VisualPlaygroundSection } from './components/VisualPlaygroundSection'
import { ContactSection } from './components/ContactSection'

export function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [theme, setTheme] = useState('light')
  const [activeSection, setActiveSection] = useState('hero')
  const lenisRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const ids = portfolioConfig.navigation.map((n) => n.id)
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Trigger CSS entrance animations on sections and dividers
  useEffect(() => {
    const targets = document.querySelectorAll('.section-block, .section-divider, .fade-up')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {!introComplete && (
        <CinematicIntro onComplete={() => setIntroComplete(true)} />
      )}

      <BackgroundScene theme={theme} />

      <Preloader />
      <ScrollProgressBar onScrollTop={() => handleNavigate('hero')} />

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection onNavigate={handleNavigate} />
        <div className="section-divider" />

        <AboutSection />
        <div className="section-divider" />

        <SkillsSection />
        <div className="section-divider" />

        <ProjectsSection />
        <div className="section-divider" />

        <ExperienceSection />
        <div className="section-divider" />

        <VisualPlaygroundSection />
        <div className="section-divider" />

        <ContactSection onNavigate={handleNavigate} />
      </main>
    </MotionConfig>
  )
}

export default App
