import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import {
  EditorialPrintFrame,
  MagneticButton,
  MaskedTextReveal,
} from './ui/MotionPrimitives'
import { PlaceholderArtwork } from './visuals/PlaceholderArtwork'
import portraitPhoto from '../assets/sathyapriya-portrait.jpg'

export function HeroSection({ onNavigate }) {
  const sectionRef = useRef(null)
  const [portraitHovered, setPortraitHovered] = useState(false)
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth > 920 : true
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)')
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 1], [0, 75])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -65])
  const cardRotate = useTransform(scrollYProgress, [0, 1], [0, -2.5])

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '98svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.8rem, 11vh, 8.8rem)',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div className="human-hero-grid">
          {/* Left Warm Editorial Introduction (parallax only on desktop so mobile stacks cleanly) */}
          <motion.div style={{ y: isDesktop ? textY : 0 }}>
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.44rem 1rem',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '1.6rem',
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                fontWeight: 500,
              }}
            >
              <span className="status-dot" />
              <span>{portfolioConfig.brand.availabilityPlaceholder}</span>
            </motion.div>

            {/* Role Label Only (No Duplicate Name at Top) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              style={{
                marginBottom: '0.85rem',
                fontSize: 'clamp(0.9rem, 1.25vw, 1.02rem)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                letterSpacing: '0.01em',
              }}
            >
              {portfolioConfig.brand.rolePlaceholder}
            </motion.div>

            {/* Unique Kinetic Capital Display Name: SATHYAPRIYA T (Red) */}
            <h1
              className="font-display hero-name-heading"
              style={{
                fontSize: 'clamp(1.75rem, 5.8vw, 4.95rem)',
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                color: 'var(--accent-primary)',
                marginBottom: '1.15rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  flexWrap: 'nowrap',
                  alignItems: 'baseline',
                  whiteSpace: 'nowrap',
                }}
              >
                {'SATHYAPRIYA'.split('').map((ch, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: '60%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.18 + idx * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -5, color: 'var(--text-primary)' }}
                    style={{
                      display: 'inline-block',
                      color: 'var(--accent-primary)',
                      cursor: 'default',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ y: '60%', opacity: 0, scale: 0.8 }}
                  animate={{ y: '0%', opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.54,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ scale: 1.12, rotate: -4, color: 'var(--text-primary)' }}
                  className="font-serif-italic"
                  style={{
                    display: 'inline-block',
                    marginLeft: '0.24em',
                    color: 'var(--accent-primary)',
                    cursor: 'default',
                    transition: 'color 0.2s ease',
                  }}
                >
                  T
                </motion.span>
              </span>
            </h1>

            {/* Compact Editorial Tagline */}
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(1.25rem, 2.3vw, 1.85rem)',
                fontWeight: 500,
                lineHeight: 1.25,
                color: 'var(--text-primary)',
                marginBottom: '1.15rem',
              }}
            >
              <MaskedTextReveal immediate delay={0.45}>
                {portfolioConfig.hero.headlineLine1}{' '}
                <span className="font-serif-italic" style={{ color: 'var(--accent-primary)' }}>
                  {portfolioConfig.hero.headlineAccent}
                </span>{' '}
                {portfolioConfig.hero.headlineLine2}
              </MaskedTextReveal>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                maxWidth: '50ch',
                color: 'var(--text-secondary)',
                fontSize: 'clamp(1rem, 1.3vw, 1.12rem)',
                lineHeight: 1.72,
                marginBottom: '2.15rem',
              }}
            >
              {portfolioConfig.hero.subheadlinePlaceholder}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1.42, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.95rem', alignItems: 'center' }}
            >
              <MagneticButton variant="primary" onClick={() => onNavigate('projects')}>
                <span>{portfolioConfig.hero.primaryCta}</span>
                <ArrowDownRight size={17} />
              </MagneticButton>

              <MagneticButton variant="secondary" onClick={() => onNavigate('contact')}>
                <span>{portfolioConfig.hero.secondaryCta}</span>
                <ArrowUpRight size={17} />
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Framed Print with Fan-Out Backing Cards on Hover */}
          <motion.div
            style={{
              y: isDesktop ? cardY : 0,
              rotate: isDesktop ? cardRotate : 0,
              position: 'relative',
              paddingInline: isDesktop ? 0 : '0.45rem',
            }}
            initial={{ opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
          >
            {/* Left Backing Print Card (Fans out on hover) */}
            <motion.div
              aria-hidden="true"
              animate={{
                rotate: portraitHovered ? -5.5 : -1.5,
                x: portraitHovered ? (isDesktop ? -14 : -6) : -3,
                y: portraitHovered ? 6 : 2,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              style={{
                position: 'absolute',
                inset: '8px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                zIndex: 0,
              }}
            />

            {/* Right Backing Print Card (Fans out on hover) */}
            <motion.div
              aria-hidden="true"
              animate={{
                rotate: portraitHovered ? 5.5 : 1.5,
                x: portraitHovered ? (isDesktop ? 14 : 6) : 3,
                y: portraitHovered ? 10 : 4,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              style={{
                position: 'absolute',
                inset: '8px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                zIndex: 0,
              }}
            />

            {/* Front Main Portrait Print Frame */}
            <div
              className="editorial-card"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxWidth: '430px',
                marginInline: 'auto',
                padding: '0.85rem 0.85rem 1.2rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-elevated)',
              }}
            >
              <EditorialPrintFrame
                onClick={() => onNavigate('about')}
                style={{ borderRadius: 'var(--radius-md)', boxShadow: 'none' }}
              >
                <PlaceholderArtwork
                  variant="portrait"
                  imageSrc={portraitPhoto}
                  imageAlt="Sathyapriya T — VLSI Engineer"
                  badge={portfolioConfig.hero.portraitBadge}
                  aspectRatio="904/1012"
                  hovered={portraitHovered}
                />
              </EditorialPrintFrame>

              <div
                className="hero-card-meta"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem 0.75rem',
                  marginTop: '1rem',
                  paddingInline: '0.35rem',
                }}
              >
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {portfolioConfig.hero.portraitNote}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <MapPin size={13} style={{ flexShrink: 0 }} />
                  {portfolioConfig.brand.locationPlaceholder}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gentle Editorial Ticker */}
      <div
        className="marquee-wrapper"
        style={{
          marginTop: 'clamp(3rem, 6vh, 4.5rem)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-secondary)',
          paddingBlock: '0.95rem',
          overflow: 'hidden',
        }}
      >
        <div className="marquee-track">
          {[...portfolioConfig.hero.marqueeItems, ...portfolioConfig.hero.marqueeItems].map(
            (item, idx) => (
              <motion.span
                key={`mq-${idx}`}
                whileHover={{ scale: 1.08, color: 'var(--accent-primary)' }}
                className="font-display"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  paddingRight: '1.5rem',
                  fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  cursor: 'default',
                }}
              >
                <span>{item}</span>
                <span style={{ color: 'var(--accent-primary)', fontSize: '0.75em' }}>•</span>
              </motion.span>
            )
          )}
        </div>
      </div>

      <style>{`
        .human-hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.85fr;
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }
        @media (max-width: 920px) {
          .human-hero-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
