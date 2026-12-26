import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, LayoutGrid, Layers, X } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { EditorialPrintFrame, MaskedTextReveal } from './ui/MotionPrimitives'
import { PlaceholderArtwork } from './visuals/PlaceholderArtwork'

export function VisualPlaygroundSection() {
  const [galleryMode, setGalleryMode] = useState('grid') // 'grid' | 'stack'
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [stackIdx, setStackIdx] = useState(0)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const frames = portfolioConfig.playground.frames

  const stepLightbox = (dir) => {
    if (lightboxIdx === null) return
    setLightboxIdx((lightboxIdx + dir + frames.length) % frames.length)
  }

  return (
    <section id="playground" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.playground.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.playground.title}</MaskedTextReveal>
            </h2>
          </div>

          <div className="gallery-header-controls">
            <p className="section-subtitle">{portfolioConfig.playground.subtitle}</p>

            {/* Interactive Grid / Photo Stack Switcher */}
            <div
              style={{
                display: 'inline-flex',
                padding: '0.26rem',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                gap: '0.2rem',
              }}
            >
              {[
                { id: 'grid', label: 'Showcase Grid', Icon: LayoutGrid },
                { id: 'stack', label: 'Photo Stack', Icon: Layers },
              ].map(({ id, label, Icon }) => {
                const active = galleryMode === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setGalleryMode(id)}
                    style={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.42rem 0.9rem',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      color: active ? '#ffffff' : 'var(--text-secondary)',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-mode-pill"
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
                    <Icon size={14} style={{ position: 'relative', zIndex: 1 }} />
                    <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {galleryMode === 'grid' ? (
            <motion.div
              key="grid-mode"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="highlights-responsive-grid"
            >
              {frames.map((frame, idx) => {
                const isHovered = hoveredIdx === idx
                return (
                  <motion.div
                    key={frame.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="editorial-card"
                    style={{
                      padding: '0.85rem 0.85rem 1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.9rem',
                      cursor: 'pointer',
                    }}
                    onClick={() => setLightboxIdx(idx)}
                  >
                    <EditorialPrintFrame
                      delay={idx * 0.04}
                      style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'none' }}
                    >
                      <div style={{ position: 'relative' }}>
                        <PlaceholderArtwork
                          variant={frame.variant}
                          imageSrc={frame.imageSrc}
                          imageAlt={frame.title}
                          badge={frame.tag}
                          aspectRatio="16/9"
                          hovered={isHovered}
                        />
                        <motion.span
                          animate={{ opacity: isHovered ? 1 : 0.8, scale: isHovered ? 1.05 : 1 }}
                          style={{
                            position: 'absolute',
                            top: '0.75rem',
                            right: '0.75rem',
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            backgroundColor: 'rgba(250, 246, 240, 0.9)',
                            color: '#1f1c18',
                            display: 'grid',
                            placeItems: 'center',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                          }}
                        >
                          <Expand size={14} />
                        </motion.span>
                      </div>
                    </EditorialPrintFrame>

                    <div style={{ paddingInline: '0.35rem' }}>
                      <h3
                        className="font-display hover-underline"
                        style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.25rem' }}
                      >
                        {frame.title}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.55 }}>
                        {frame.caption}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="stack-mode"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2.25rem',
                paddingBlock: '1rem',
              }}
            >
              <div
                onClick={() => setStackIdx((prev) => (prev + 1) % frames.length)}
                className="gallery-stack-box"
                style={{
                  position: 'relative',
                  width: 'min(680px, calc(100% - 1.5rem))',
                  aspectRatio: '16 / 9',
                  cursor: 'pointer',
                }}
              >
                {frames.map((frame, i) => {
                  const offset = (i - stackIdx + frames.length) % frames.length
                  const isFront = offset === 0

                  return (
                    <motion.div
                      key={frame.id}
                      animate={{
                        scale: isFront ? 1 : offset === 1 ? 0.95 : offset === 2 ? 0.9 : 0.85,
                        y: offset * 10,
                        x: offset % 2 === 0 ? offset * -5 : offset * 6,
                        rotate: isFront ? 0 : offset % 2 === 0 ? -2.2 : 2.2,
                        zIndex: frames.length - offset,
                        opacity: isFront ? 1 : 0.86 - offset * 0.12,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      className="editorial-card"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                      }}
                    >
                      <PlaceholderArtwork
                        variant={frame.variant}
                        imageSrc={frame.imageSrc}
                        imageAlt={frame.title}
                        badge={`${frame.tag} · ${frame.title}`}
                        aspectRatio="auto"
                        hovered={isFront}
                      />
                    </motion.div>
                  )
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '0.85rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => setStackIdx((prev) => (prev - 1 + frames.length) % frames.length)}
                  className="editorial-card"
                  style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.84rem', fontWeight: 500 }}
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(stackIdx)}
                  style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-primary)' }}
                >
                  Open Lightbox ({stackIdx + 1}/{frames.length})
                </button>
                <button
                  type="button"
                  onClick={() => setStackIdx((prev) => (prev + 1) % frames.length)}
                  className="editorial-card"
                  style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-pill)', fontSize: '0.84rem', fontWeight: 500 }}
                >
                  Next →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Responsive 16:9 Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 160,
              backgroundColor: 'rgba(24, 21, 18, 0.78)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(0.75rem, 2.5vw, 1.5rem)',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(920px, 100%)',
                maxHeight: '92vh',
                overflowY: 'auto',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                padding: 'clamp(0.9rem, 2.5vw, 1.25rem)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
                <span className="font-display" style={{ fontWeight: 600, fontSize: 'clamp(0.98rem, 2vw, 1.15rem)' }}>
                  {frames[lightboxIdx].title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close Lightbox"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    border: '1px solid var(--border-subtle)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={frames[lightboxIdx].id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PlaceholderArtwork
                      variant={frames[lightboxIdx].variant}
                      imageSrc={frames[lightboxIdx].imageSrc}
                      imageAlt={frames[lightboxIdx].title}
                      badge={frames[lightboxIdx].caption}
                      aspectRatio="16/9"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                <button type="button" onClick={() => stepLightbox(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem', fontWeight: 500 }}>
                  <ArrowLeft size={15} /> Previous
                </button>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {lightboxIdx + 1} of {frames.length}
                </span>
                <button type="button" onClick={() => stepLightbox(1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem', fontWeight: 500 }}>
                  Next <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-header-controls {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.9rem;
        }
        .highlights-responsive-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(1rem, 2.5vw, 1.5rem);
        }
        @media (max-width: 820px) {
          .gallery-header-controls {
            align-items: flex-start;
          }
          .highlights-responsive-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
