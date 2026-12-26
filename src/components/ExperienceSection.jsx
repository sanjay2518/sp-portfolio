import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { MaskedTextReveal, WarmCard } from './ui/MotionPrimitives'

export function ExperienceSection() {
  const [tab, setTab] = useState('work')
  const [selectedId, setSelectedId] = useState(portfolioConfig.experience.work[0]?.id)
  const railRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 0.8', 'end 0.55'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 24 })

  const items =
    tab === 'work'
      ? portfolioConfig.experience.work
      : portfolioConfig.experience.education

  const activeItem = items.find((i) => i.id === selectedId) || items[0]

  const handleTabChange = (nextTab) => {
    setTab(nextTab)
    const first =
      nextTab === 'work'
        ? portfolioConfig.experience.work[0]?.id
        : portfolioConfig.experience.education[0]?.id
    setSelectedId(first)
  }

  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.experience.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.experience.title}</MaskedTextReveal>
            </h2>
          </div>

          <p className="section-subtitle">{portfolioConfig.experience.subtitle}</p>
        </div>

        {/* Toggle */}
        <div
          style={{
            display: 'inline-flex',
            padding: '0.28rem',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-elevated)',
            gap: '0.25rem',
            marginBottom: '2.25rem',
          }}
        >
          {[
            { id: 'work', label: 'Work Experience', Icon: Briefcase },
            { id: 'education', label: 'Education & Certifications', Icon: GraduationCap },
          ].map(({ id, label, Icon }) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleTabChange(id)}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.52rem 1.15rem',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="exp-tab-pill"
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
                <Icon size={15} style={{ position: 'relative', zIndex: 1 }} />
                <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
              </button>
            )
          })}
        </div>

        {/* Scroll-Drawn Ink Rail + Split Stage */}
        <div className="human-timeline-grid">
          <div ref={railRef} style={{ position: 'relative', paddingLeft: '1.65rem' }}>
            {/* Base Track */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '5px',
                top: '12px',
                bottom: '12px',
                width: '2px',
                backgroundColor: 'var(--border-subtle)',
              }}
            />
            {/* Scroll-Drawn Ink Line */}
            <motion.div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '5px',
                top: '12px',
                bottom: '12px',
                width: '2px',
                backgroundColor: 'var(--accent-primary)',
                transformOrigin: 'top center',
                scaleY: lineScale,
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {items.map((item, idx) => {
                const active = activeItem?.id === item.id
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    style={{ position: 'relative' }}
                  >
                    {/* Ink Bead Dot */}
                    <motion.span
                      animate={{ scale: active ? 1.25 : 1 }}
                      style={{
                        position: 'absolute',
                        left: '-1.65rem',
                        top: '1.45rem',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-primary)',
                        border: '2px solid var(--accent-primary)',
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="editorial-card"
                      style={{
                        width: '100%',
                        position: 'relative',
                        textAlign: 'left',
                        padding: '1.2rem 1.35rem',
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-secondary)',
                        boxShadow: active ? 'var(--shadow-card)' : 'none',
                      }}
                    >
                      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.3rem' }}>
                        {item.period}
                      </div>
                      <div className="font-display" style={{ fontWeight: 600, fontSize: '1.12rem' }}>
                        {item.role}
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.18rem' }}>
                        {item.organization}
                      </div>
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {activeItem && (
            <WarmCard style={{ padding: 'clamp(1.5rem, 3vw, 2.3rem)', minHeight: '290px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.99 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.9rem' }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                      {activeItem.period}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <MapPin size={14} /> {activeItem.location}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', fontWeight: 600, marginBottom: '0.25rem' }}>
                    {activeItem.role}
                  </h3>
                  <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--accent-secondary)', marginBottom: '1.15rem' }}>
                    {activeItem.organization}
                  </div>

                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.72, marginBottom: '1.3rem' }}>
                    {activeItem.summary}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {activeItem.highlights.map((bullet, bIdx) => (
                      <motion.li
                        key={`${activeItem.id}-${bIdx}`}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: bIdx * 0.08 }}
                        style={{
                          padding: '0.65rem 0.9rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--bg-secondary)',
                          fontSize: '0.92rem',
                          display: 'flex',
                          gap: '0.6rem',
                        }}
                      >
                        <span style={{ color: 'var(--accent-primary)' }}>•</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </WarmCard>
          )}
        </div>
      </div>

      <style>{`
        .human-timeline-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (max-width: 900px) {
          .human-timeline-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
