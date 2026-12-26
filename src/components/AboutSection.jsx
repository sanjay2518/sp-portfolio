import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, FileText, RefreshCw } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import {
  MagneticButton,
  MaskedTextReveal,
  ScrollScrubHeadline,
  WarmCard,
} from './ui/MotionPrimitives'
import { PlaceholderArtwork } from './visuals/PlaceholderArtwork'
import snapshotVlsiImg from '../assets/snapshots/snapshot-vlsi-layout.jpg'
import snapshotLabviewImg from '../assets/snapshots/snapshot-labview-automation.jpg'
import snapshotEmbeddedImg from '../assets/snapshots/snapshot-embedded-prototype.jpg'

const studioSnapshots = [
  { id: 'snap-1', variant: 'still', badge: 'VLSI & Analog Layout', imageSrc: snapshotVlsiImg },
  { id: 'snap-2', variant: 'arch', badge: 'LabVIEW Test Automation', imageSrc: snapshotLabviewImg },
  { id: 'snap-3', variant: 'horizon', badge: 'Embedded Hardware Prototype', imageSrc: snapshotEmbeddedImg },
]

export function AboutSection() {
  const [activeTab, setActiveTab] = useState(portfolioConfig.about.tabs[0].id)
  const [snapIdx, setSnapIdx] = useState(0)
  const [imageHovered, setImageHovered] = useState(false)
  const [resumeToast, setResumeToast] = useState(false)

  const currentTab =
    portfolioConfig.about.tabs.find((t) => t.id === activeTab) ||
    portfolioConfig.about.tabs[0]

  const handleResumePreview = () => {
    setResumeToast(true)
    setTimeout(() => setResumeToast(false), 3000)
  }

  const nextSnapshot = () => {
    setSnapIdx((prev) => (prev + 1) % studioSnapshots.length)
  }

  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.about.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.about.title}</MaskedTextReveal>
            </h2>
          </div>

          <div style={{ position: 'relative' }}>
            <MagneticButton variant="secondary" onClick={handleResumePreview}>
              <FileText size={16} />
              <span>{portfolioConfig.brand.resumeSlotNote}</span>
              <ArrowUpRight size={15} />
            </MagneticButton>

            <AnimatePresence>
              {resumeToast && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.94 }}
                  className="editorial-card resume-toast-pill"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.6rem)',
                    left: 0,
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 0.95rem',
                    fontSize: '0.82rem',
                    maxWidth: 'calc(100vw - 2rem)',
                  }}
                >
                  <CheckCircle2 size={15} color="var(--accent-secondary)" />
                  <span>B.E. ECE (Honor&apos;s in VLSI) · CGPA 9.37 (93%)</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Scroll-Scrubbed Statement */}
        <ScrollScrubHeadline
          text={portfolioConfig.about.scrubStatement}
          className="font-display"
          style={{
            fontSize: 'clamp(1.5rem, 3.1vw, 2.55rem)',
            fontWeight: 500,
            lineHeight: 1.24,
            letterSpacing: '-0.02em',
            marginBottom: 'clamp(2.75rem, 5vw, 4rem)',
            maxWidth: '30ch',
          }}
        />

        <div className="human-about-grid">
          {/* Left Tabbed Story Card */}
          <WarmCard style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.45rem',
                marginBottom: '1.6rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              {portfolioConfig.about.tabs.map((tab) => {
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      position: 'relative',
                      padding: '0.48rem 1rem',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: active ? '#ffffff' : 'var(--text-secondary)',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-story-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 'var(--radius-pill)',
                          backgroundColor: 'var(--accent-primary)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: '0.85rem' }}
                >
                  {currentTab.heading}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                  {currentTab.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                      {p}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="human-metrics-grid">
              {portfolioConfig.about.highlights.map((m, idx) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, borderColor: 'var(--accent-primary)' }}
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    transition: 'border-color 0.25s ease',
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: '1.65rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                      lineHeight: 1.1,
                    }}
                  >
                    {m.value}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {m.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </WarmCard>

          {/* Right Interactive Photo Shuffle Stack */}
          <div
            style={{ paddingRight: '0.75rem', width: '100%' }}
            onMouseEnter={() => setImageHovered(true)}
            onMouseLeave={() => setImageHovered(false)}
          >
            <div
              onClick={nextSnapshot}
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16/9',
                cursor: 'pointer',
              }}
            >
              {studioSnapshots.map((snap, idx) => {
                const offset = (idx - snapIdx + studioSnapshots.length) % studioSnapshots.length
                const isFront = offset === 0

                return (
                  <motion.div
                    key={snap.id}
                    animate={{
                      scale: isFront ? 1 : offset === 1 ? 0.95 : 0.9,
                      y: isFront ? 0 : offset === 1 ? 12 : 22,
                      x: isFront ? 0 : offset === 1 ? 6 : 12,
                      rotate: isFront ? (imageHovered ? -1.2 : 0) : offset === 1 ? 1.8 : 3.5,
                      zIndex: studioSnapshots.length - offset,
                      opacity: isFront ? 1 : offset === 1 ? 0.86 : 0.65,
                    }}
                    transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                    className="editorial-card"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                    }}
                  >
                    <PlaceholderArtwork
                      variant={snap.variant}
                      imageSrc={snap.imageSrc}
                      imageAlt={snap.badge}
                      badge={snap.badge}
                      aspectRatio="auto"
                      hovered={isFront && imageHovered}
                    />
                  </motion.div>
                )
              })}

              {/* Shuffle Hint Pill */}
              <motion.span
                animate={{ rotate: imageHovered ? 180 : 0 }}
                transition={{ duration: 0.45 }}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  zIndex: 10,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(250, 246, 240, 0.9)',
                  border: '1px solid rgba(31, 28, 24, 0.14)',
                  color: '#1f1c18',
                  display: 'grid',
                  placeItems: 'center',
                  pointerEvents: 'none',
                }}
              >
                <RefreshCw size={15} />
              </motion.span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '2.1rem',
              }}
            >
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Click photo stack to flip snapshots ({snapIdx + 1}/{studioSnapshots.length})
              </p>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {studioSnapshots.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSnapIdx(idx)}
                    aria-label={`Show snapshot ${idx + 1}`}
                    style={{
                      width: snapIdx === idx ? 22 : 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: snapIdx === idx ? 'var(--accent-primary)' : 'var(--border-strong)',
                      transition: 'width 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .human-about-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(1.75rem, 4vw, 3.5rem);
          align-items: start;
        }
        .human-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.85rem;
          margin-top: 1.75rem;
        }
        @media (max-width: 920px) {
          .human-about-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .human-metrics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
