import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { portfolioConfig } from '../data/portfolioConfig'
import { MagneticButton, MaskedTextReveal, WarmCard } from './ui/MotionPrimitives'

export function ContactSection({ onNavigate }) {
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(portfolioConfig.brand.emailPlaceholder).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <footer id="contact" className="section-block" style={{ paddingBottom: '2.75rem' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">{portfolioConfig.contact.eyebrow}</span>
            <h2 className="section-title">
              <MaskedTextReveal>{portfolioConfig.contact.title}</MaskedTextReveal>
            </h2>
          </div>

          <p className="section-subtitle">{portfolioConfig.contact.subtitle}</p>
        </div>

        <div className="human-contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <WarmCard style={{ padding: '1.85rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
                Direct Contact
              </div>

              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(1.08rem, 2vw, 1.4rem)',
                  fontWeight: 600,
                  wordBreak: 'break-word',
                  marginBottom: '0.35rem',
                }}
              >
                {portfolioConfig.brand.emailPlaceholder}
              </div>

              <div style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                {portfolioConfig.brand.phonePlaceholder}
              </div>

              <MagneticButton variant="secondary" onClick={handleCopyEmail}>
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                    >
                      <Check size={16} color="var(--accent-secondary)" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                    >
                      <Copy size={15} />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </MagneticButton>
            </WarmCard>

            <div className="human-socials-grid">
              {portfolioConfig.contact.socials.map((soc) => {
                const isExternal = soc.href.startsWith('http')
                return (
                  <motion.a
                    key={soc.label}
                    href={soc.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -2 }}
                    className="editorial-card"
                    style={{
                      padding: '1.05rem 1.15rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{soc.label}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {soc.handle}
                      </div>
                    </div>
                    <ArrowUpRight size={15} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                  </motion.a>
                )
              })}
            </div>
          </div>

          <WarmCard style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.35rem' }}>
              <Mail size={18} color="var(--accent-primary)" />
              <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 600 }}>
                Send a note
              </h3>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="field-group">
                <input
                  id="contact-name"
                  type="text"
                  className="field-input"
                  placeholder=" "
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  required
                />
                <label htmlFor="contact-name" className="field-label">Your Name</label>
              </div>

              <div className="field-group">
                <input
                  id="contact-email"
                  type="email"
                  className="field-input"
                  placeholder=" "
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  required
                />
                <label htmlFor="contact-email" className="field-label">Email Address</label>
              </div>

              <div className="field-group">
                <textarea
                  id="contact-message"
                  rows={4}
                  className="field-input"
                  placeholder=" "
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                  style={{ resize: 'vertical' }}
                />
                <label htmlFor="contact-message" className="field-label">How can we collaborate?</label>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '0.4rem' }}>
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.88rem 1.7rem',
                    borderRadius: 'var(--radius-pill)',
                    backgroundColor: 'var(--accent-primary)',
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                  }}
                >
                  <span>Send Message</span>
                  <Send size={15} />
                </motion.button>

                <AnimatePresence>
                  {submitted && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-secondary)', fontWeight: 500 }}
                    >
                      <Check size={16} /> Note preview sent!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </WarmCard>
        </div>

        {/* Grounded Human Footer */}
        <div
          style={{
            marginTop: 'clamp(4rem, 7vw, 5.5rem)',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          <div>
            <div className="font-display" style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.3rem)', fontWeight: 600 }}>
              {portfolioConfig.brand.namePlaceholder}
            </div>
            <div style={{ color: 'var(--text-muted)', marginTop: '0.35rem', fontSize: '0.86rem' }}>
              {portfolioConfig.brand.rolePlaceholder} · {portfolioConfig.brand.locationPlaceholder}
            </div>
          </div>

          <motion.button
            type="button"
            onClick={() => onNavigate('hero')}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to Top"
            className="editorial-card"
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>

      <style>{`
        .human-contact-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(1.5rem, 4vw, 3rem);
          align-items: start;
        }
        .human-socials-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem;
        }
        @media (max-width: 900px) {
          .human-contact-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 560px) {
          .human-socials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  )
}
