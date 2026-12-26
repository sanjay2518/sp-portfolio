import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Columns, Expand, Layers, X } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { MaskedTextReveal } from './ui/MotionPrimitives'
import { PlaceholderArtwork } from './visuals/PlaceholderArtwork'

export function VisualPlaygroundSection() {
  const [galleryMode, setGalleryMode] = useState('strip') // 'strip' | 'stack'
  const [activeFlex, setActiveFlex] = useState(0)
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

            {/* Interactive Strip / Card Stack Switcher */}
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
                { id: 'strip', label: 'Lookbook Strip', Icon: Columns },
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
          {galleryMode === 'strip' ? (
            <motion.div
              key="strip-mode"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lookbook-strip"
            >
              {frames.map((frame, idx) => {
                const expanded = activeFlex === idx
                return (
                  <motion.div
                    key={frame.id}
                    layout
                    onMouseEnter={() => setActiveFlex(idx)}
                    onClick={() => setLightboxIdx(idx)}
                    animate={{ flex: expanded ? 3.2 : 1 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="lookbook-panel editorial-card"
                    style={{
                      position: 'relative',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                  >
                    <PlaceholderArtwork
                      variant={frame.variant}
                      imageSrc={frame.imageSrc}
                      imageAlt={frame.title}
                      badge=""
                      aspectRatio="auto"
                      hovered={expanded}
                    />

                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(31,28,24,0.04) 40%, rgba(31,28,24,0.75) 100%)',
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        pointerEvents: 'none',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span
                          style={{
                            padding: '0.28rem 0.68rem',
                            borderRadius: '999px',
                            backgroundColor: 'rgba(250, 246, 240, 0.9)',
                            color: '#1f1c18',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                          }}
                        >
                          {frame.tag}
                        </span>

                        {expanded && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: '50%',
                              backgroundColor: 'rgba(250, 246, 240, 0.9)',
                              color: '#1f1c18',
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <Expand size={14} />
                          </motion.span>
                        )}
                      </div>

                      <div>
                        <h3
                          className="font-display"
                          style={{
                            color: '#faf6f0',
                            fontSize: expanded ? '1.35rem' : '1rem',
                            fontWeight: 600,
                            whiteSpace: expanded ? 'normal' : 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {frame.title}
                        </h3>
                        {expanded && (
                          <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ color: '#e5ddd0', fontSize: '0.86rem', marginTop: '0.25rem' }}
                          >
                            {frame.caption}
                          </motion.p>
                        )}
                      </div>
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
                gap: '1.5rem',
                paddingBlock: '1rem',
              }}
            >
              <div
                onClick={() => setStackIdx((prev) => (prev + 1) % frames.length)}
                className="gallery-stack-box"
                style={{
                  position: 'relative',
                  width: 'min(620px, calc(100% - 1.5rem))',
                  height: 'clamp(250px, 60vw, 380px)',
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
                        scale: isFront ? 1 : offset === 1 ? 0.94 : offset === 2 ? 0.88 : 0.82,
                        y: offset * 14,
                        x: offset % 2 === 0 ? offset * -10 : offset * 12,
                        rotate: isFront ? 0 : offset % 2 === 0 ? -3.5 : 3.5,
                        zIndex: frames.length - offset,
                        opacity: isFront ? 1 : 0.85 - offset * 0.12,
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

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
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

      {/* Lightbox */}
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
              padding: '1.5rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(880px, 100%)',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                padding: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="font-display" style={{ fontWeight: 600, fontSize: '1.1rem' }}>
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
        .lookbook-strip {
          display: flex;
          gap: 1rem;
          height: 390px;
        }
        @media (max-width: 820px) {
          .gallery-header-controls {
            align-items: flex-start;
          }
          .lookbook-strip {
            flex-direction: column;
            height: auto;
          }
          .lookbook-panel {
            min-height: 210px;
            flex: none !important;
          }
        }
      `}</style>
    </section>
  )
}
