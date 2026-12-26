import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Gauge, Layers, Microchip } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { MaskedTextReveal, WarmCard } from './ui/MotionPrimitives'

const iconMap = {
  'VLSI & RTL': Microchip,
  'Analog & ASIC': Layers,
  'Embedded & PCB': Cpu,
  'LabVIEW & Software': Gauge,
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredCard, setHoveredCard] = useState(null)

  const filtered =
    activeCategory === 'All'
      ? portfolioConfig.skills.items
      : portfolioConfig.skills.items.filter((item) => item.category === activeCategory)

  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.skills.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.skills.title}</MaskedTextReveal>
            </h2>
          </div>

          <p className="section-subtitle">{portfolioConfig.skills.subtitle}</p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.25rem' }}>
          {portfolioConfig.skills.categories.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                style={{
                  position: 'relative',
                  padding: '0.52rem 1.1rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-elevated)',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="skills-cat-pill"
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
                <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
              </button>
            )
          })}
        </div>

        {/* Clean 2x2 Editorial Craft Cards with Kinetic Hover */}
        <motion.div layout className="human-skills-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon = iconMap[item.category] || Layers
              const isHovered = hoveredCard === item.id
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <WarmCard delay={idx * 0.06} style={{ padding: '1.85rem', height: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.1rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {item.category}
                      </span>
                      <motion.div
                        animate={{
                          rotate: isHovered ? 12 : 0,
                          scale: isHovered ? 1.12 : 1,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '11px',
                          backgroundColor: isHovered ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                          color: isHovered ? '#ffffff' : 'var(--accent-primary)',
                          display: 'grid',
                          placeItems: 'center',
                          transition: 'background-color 0.25s ease, color 0.25s ease',
                        }}
                      >
                        <Icon size={18} />
                      </motion.div>
                    </div>

                    <h3
                      className="font-display"
                      style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: '0.55rem' }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                        lineHeight: 1.68,
                        marginBottom: '1.35rem',
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Animated Progress Bar */}
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div
                        style={{
                          height: 5,
                          borderRadius: 999,
                          backgroundColor: 'var(--bg-secondary)',
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            height: '100%',
                            borderRadius: 999,
                            background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {item.tags.map((tag, tIdx) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: 0.05 * tIdx }}
                          whileHover={{
                            y: -3,
                            backgroundColor: 'var(--accent-primary)',
                            color: '#ffffff',
                          }}
                          style={{
                            padding: '0.35rem 0.78rem',
                            borderRadius: 'var(--radius-pill)',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-subtle)',
                            fontSize: '0.78rem',
                            color: 'var(--text-secondary)',
                            fontWeight: 500,
                            transition: 'background-color 0.2s ease, color 0.2s ease',
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </WarmCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        .human-skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 820px) {
          .human-skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
