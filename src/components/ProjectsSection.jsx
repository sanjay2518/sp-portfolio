import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List, X } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { EditorialPrintFrame, MaskedTextReveal } from './ui/MotionPrimitives'
import { PlaceholderArtwork } from './visuals/PlaceholderArtwork'

export function ProjectsSection() {
  const [filter, setFilter] = useState('All')
  const [viewMode, setViewMode] = useState('grid')
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0)

  const items = portfolioConfig.projects.items
  const filteredProjects =
    filter === 'All' ? items : items.filter((p) => p.category === filter)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const openProject = (proj) => {
    setActiveGalleryIdx(0)
    setSelectedProject(proj)
  }

  const cycleProject = (dir) => {
    if (!selectedProject) return
    const idx = items.findIndex((p) => p.id === selectedProject.id)
    const nextIdx = (idx + dir + items.length) % items.length
    setActiveGalleryIdx(0)
    setSelectedProject(items[nextIdx])
  }

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.projects.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.projects.title}</MaskedTextReveal>
            </h2>
          </div>

          <p className="section-subtitle">{portfolioConfig.projects.subtitle}</p>
        </div>

        {/* Filter & View Switcher */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2.25rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {portfolioConfig.projects.categories.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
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
                      layoutId="proj-cat-pill"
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

          <div
            style={{
              display: 'inline-flex',
              padding: '0.25rem',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
              gap: '0.2rem',
            }}
          >
            {[
              { id: 'grid', label: 'Grid', Icon: LayoutGrid },
              { id: 'list', label: 'List', Icon: List },
            ].map(({ id, label, Icon }) => {
              const active = viewMode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.4rem 0.85rem',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-view-toggle"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 'var(--radius-pill)',
                        backgroundColor: 'var(--text-primary)',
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

        {/* Projects Grid / List */}
        <motion.div
          layout
          className={viewMode === 'grid' ? 'human-projects-grid' : 'human-projects-list'}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHovered = hoveredId === project.id

              return viewMode === 'grid' ? (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="editorial-card"
                  style={{
                    padding: '1rem 1rem 1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  <EditorialPrintFrame
                    onClick={() => openProject(project)}
                    delay={idx * 0.06}
                    style={{ borderRadius: 'var(--radius-sm)', boxShadow: 'none' }}
                  >
                    <div style={{ position: 'relative' }}>
                      <PlaceholderArtwork
                        variant={project.artVariant}
                        imageSrc={project.imageSrc}
                        imageAlt={project.title}
                        badge={`${project.category} · ${project.year}`}
                        aspectRatio="16/10"
                        hovered={isHovered}
                      />

                      {/* Floating Hover Read Case Study Pill */}
                      <motion.div
                        initial={false}
                        animate={{
                          y: isHovered ? 0 : 18,
                          opacity: isHovered ? 1 : 0,
                        }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          position: 'absolute',
                          right: '1rem',
                          bottom: '1rem',
                          padding: '0.42rem 0.95rem',
                          borderRadius: 'var(--radius-pill)',
                          backgroundColor: 'var(--accent-primary)',
                          color: '#ffffff',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          boxShadow: '0 8px 20px rgba(31, 28, 24, 0.2)',
                          pointerEvents: 'none',
                        }}
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight size={14} />
                      </motion.div>
                    </div>
                  </EditorialPrintFrame>

                  <div
                    onClick={() => openProject(project)}
                    style={{ cursor: 'pointer', paddingInline: '0.35rem' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.35rem',
                      }}
                    >
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                        {project.role}
                      </span>
                      <motion.span
                        animate={{ x: isHovered ? 3 : 0, y: isHovered ? -3 : 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ArrowUpRight size={17} color={isHovered ? 'var(--accent-primary)' : 'var(--text-muted)'} />
                      </motion.span>
                    </div>

                    <h3
                      className="font-display hover-underline"
                      style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: '0.45rem' }}
                    >
                      {project.title}
                    </h3>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.62, marginBottom: '0.85rem' }}>
                      {project.tagline}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: '0.28rem 0.7rem',
                            borderRadius: 'var(--radius-pill)',
                            backgroundColor: 'var(--bg-secondary)',
                            fontSize: '0.75rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ) : (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => openProject(project)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="editorial-card human-project-list-row"
                  style={{
                    position: 'relative',
                    cursor: 'pointer',
                    padding: '1.35rem 1.5rem',
                    overflow: 'visible',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
                      {project.category} · {project.year}
                    </div>
                    <h3 className="font-display hover-underline" style={{ fontSize: '1.3rem', fontWeight: 600 }}>
                      {project.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                      {project.tagline}
                    </p>
                  </div>

                  {/* Floating Thumbnail Preview on Row Hover */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.85, rotate: -4, y: 8 }}
                          animate={{ opacity: 1, scale: 1, rotate: 2, y: 0 }}
                          exit={{ opacity: 0, scale: 0.85, y: 8 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                          className="list-floating-preview"
                          style={{
                            width: 140,
                            borderRadius: 'var(--radius-sm)',
                            overflow: 'hidden',
                            border: '2px solid var(--bg-elevated)',
                            boxShadow: 'var(--shadow-soft)',
                          }}
                        >
                          <PlaceholderArtwork
                            variant={project.artVariant}
                            imageSrc={project.imageSrc}
                            imageAlt={project.title}
                            badge=""
                            aspectRatio="16/10"
                            hovered={true}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.span
                      animate={{ rotate: isHovered ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: isHovered ? 'var(--accent-primary)' : 'transparent',
                        color: isHovered ? '#ffffff' : 'var(--text-primary)',
                        display: 'grid',
                        placeItems: 'center',
                        transition: 'background-color 0.25s ease, color 0.25s ease',
                      }}
                    >
                      <ArrowUpRight size={17} />
                    </motion.span>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 150,
              backgroundColor: 'rgba(24, 21, 18, 0.72)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 'clamp(0.75rem, 2.5vw, 2rem)',
            }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 28, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(900px, 100%)',
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-soft)',
                padding: 'clamp(1.35rem, 3.5vw, 2.4rem)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close Case Study"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-elevated)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <h3 className="font-display" style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.45rem)', fontWeight: 600, marginBottom: '1.35rem' }}>
                {selectedProject.title}
              </h3>

              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedProject.id}-${activeGalleryIdx}`}
                    initial={{ opacity: 0, x: 28, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -28, scale: 0.98 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <PlaceholderArtwork
                      variant={selectedProject.caseStudy.galleryFrames[activeGalleryIdx]?.variant || selectedProject.artVariant}
                      imageSrc={selectedProject.caseStudy.galleryFrames[activeGalleryIdx]?.imageSrc || selectedProject.imageSrc}
                      imageAlt={selectedProject.title}
                      badge={selectedProject.caseStudy.galleryFrames[activeGalleryIdx]?.label || 'Project Image'}
                      aspectRatio="16/8.8"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.85rem' }}>
                {selectedProject.caseStudy.galleryFrames.map((frame, fIdx) => (
                  <button
                    key={frame.label}
                    type="button"
                    onClick={() => setActiveGalleryIdx(fIdx)}
                    style={{
                      padding: '0.42rem 0.95rem',
                      borderRadius: 'var(--radius-pill)',
                      border: '1px solid var(--border-subtle)',
                      backgroundColor: activeGalleryIdx === fIdx ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                      color: activeGalleryIdx === fIdx ? '#ffffff' : 'var(--text-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    {frame.label}
                  </button>
                ))}
              </div>

              <div className="human-modal-grid">
                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.4rem' }}>Overview</h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedProject.caseStudy.overview}</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.4rem' }}>The Challenge</h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedProject.caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.4rem' }}>What I Built</h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{selectedProject.caseStudy.solution}</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Outcomes</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {selectedProject.caseStudy.impact.map((imp) => (
                      <div key={imp} style={{ padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-secondary)', fontSize: '0.88rem' }}>
                        {imp}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.75rem', paddingTop: '1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" onClick={() => cycleProject(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem', fontWeight: 500 }}>
                  <ArrowLeft size={15} /> Previous Project
                </button>
                <button type="button" onClick={() => cycleProject(1)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.86rem', fontWeight: 500 }}>
                  Next Project <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .human-projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .human-projects-list {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }
        .human-project-list-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .human-modal-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        @media (max-width: 820px) {
          .human-projects-grid,
          .human-modal-grid {
            grid-template-columns: 1fr;
          }
          .human-project-list-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .list-floating-preview {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
