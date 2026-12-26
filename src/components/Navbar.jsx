import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'

export function Navbar({ theme, toggleTheme, activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: scrolled ? 'var(--bg-glass)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
          transition: 'background-color 0.35s ease, border-color 0.35s ease',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: scrolled ? '68px' : '80px',
            transition: 'height 0.35s ease',
          }}
        >
          {/* Left Name / Brand */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="font-display"
            style={{
              fontSize: '1.15rem',
              fontWeight: 600,
              letterSpacing: '-0.02em',
            }}
          >
            {portfolioConfig.brand.monogram}
          </button>

          {/* Center Clean Links */}
          <nav aria-label="Main Navigation" className="human-nav-links">
            {portfolioConfig.navigation.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  style={{
                    position: 'relative',
                    padding: '0.45rem 0.78rem',
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    transition: 'color 0.25s ease',
                  }}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="human-nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      style={{
                        position: 'absolute',
                        left: '0.78rem',
                        right: '0.78rem',
                        bottom: '2px',
                        height: '2px',
                        borderRadius: '2px',
                        backgroundColor: 'var(--accent-primary)',
                      }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.92 }}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'grid', placeItems: 'center' }}
                >
                  {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              className="human-nav-cta"
              onClick={() => handleLinkClick('contact')}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: '0.52rem 1.15rem',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                fontSize: '0.86rem',
                fontWeight: 600,
              }}
            >
              Say Hello
            </motion.button>

            <button
              type="button"
              className="human-nav-mobile-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                display: 'none',
                placeItems: 'center',
              }}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </motion.header>

      <style>{`
        .human-nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        @media (max-width: 900px) {
          .human-nav-links,
          .human-nav-cta {
            display: none !important;
          }
          .human-nav-mobile-btn {
            display: grid !important;
          }
        }
      `}</style>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              backgroundColor: 'var(--bg-primary)',
              padding: '6.5rem 2rem 2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {portfolioConfig.navigation.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => handleLinkClick(item.id)}
                  className="font-display"
                  style={{
                    textAlign: 'left',
                    fontSize: '2rem',
                    fontWeight: 600,
                    paddingBlock: '0.45rem',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {portfolioConfig.brand.namePlaceholder} · {portfolioConfig.brand.locationPlaceholder}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
