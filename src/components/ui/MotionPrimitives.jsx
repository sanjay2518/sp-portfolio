import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

/* --------------------------------------------------------------------------
   1. WARM EDITORIAL WELCOME CURTAIN (TWO-STAGE SPLIT REVEAL)
   -------------------------------------------------------------------------- */
export function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 950)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            backgroundColor: '#ffffff',
            color: '#0a0a0a',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
            padding: '2rem',
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <motion.span
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-italic"
              style={{
                fontSize: 'clamp(1.9rem, 4.4vw, 3.3rem)',
                color: '#0a0a0a',
                display: 'inline-block',
              }}
            >
              Precision in{' '}
              <span style={{ color: '#e8180c' }}>silicon &amp; code.</span>
            </motion.span>
          </div>

          {/* Animated Signal-Red Stroke */}
          <svg width="180" height="14" viewBox="0 0 180 14" fill="none">
            <motion.path
              d="M4 9 C 48 2, 126 12, 176 5"
              stroke="#e8180c"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* --------------------------------------------------------------------------
   2. TOP READING PROGRESS HAIRLINE + FLOATING SCROLL RING
   -------------------------------------------------------------------------- */
export function ScrollProgressBar({ onScrollTop }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })
  const [showOrb, setShowOrb] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowOrb(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
          transformOrigin: '0% 50%',
          scaleX,
          zIndex: 130,
        }}
      />

      <AnimatePresence>
        {showOrb && (
          <motion.button
            type="button"
            onClick={onScrollTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            style={{
              position: 'fixed',
              right: '1.35rem',
              bottom: '1.35rem',
              zIndex: 110,
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-soft)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <svg
              viewBox="0 0 48 48"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                transform: 'rotate(-90deg)',
              }}
            >
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="2.2"
                style={{ pathLength: scaleX }}
              />
            </svg>
            <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              ↑
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}

/* --------------------------------------------------------------------------
   3. MASKED TEXT REVEAL (WITH SLIGHT ROTATIONSETTLE)
   -------------------------------------------------------------------------- */
export function MaskedTextReveal({
  children,
  delay = 0,
  duration = 0.85,
  immediate = false,
  className = '',
  style = {},
}) {
  const targetAnim = { y: '0%', rotate: 0, opacity: 1 }
  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        ...style,
      }}
    >
      <motion.span
        style={{ display: 'inline-block', transformOrigin: 'left bottom' }}
        initial={{ y: '112%', rotate: 2.5, opacity: 0 }}
        animate={immediate ? targetAnim : undefined}
        whileInView={immediate ? undefined : targetAnim}
        viewport={immediate ? undefined : { once: true, amount: 0.05 }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/* --------------------------------------------------------------------------
   4. SCROLL-SCRUBBED EDITORIAL STATEMENT
   -------------------------------------------------------------------------- */
function ScrubWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  const y = useTransform(progress, range, [6, 0])

  return (
    <motion.span style={{ opacity, y, display: 'inline-block', marginRight: '0.28em' }}>
      {word}
    </motion.span>
  )
}

export function ScrollScrubHeadline({ text, className = '', style = {} }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.45'],
  })

  const words = text.split(' ')

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, idx) => {
        const start = idx / words.length
        const end = start + 1 / words.length
        return (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        )
      })}
    </p>
  )
}

/* --------------------------------------------------------------------------
   5. TACTILE MAGNETIC BUTTON WITH ELASTIC WAVE FILL
   -------------------------------------------------------------------------- */
export function MagneticButton({
  children,
  variant = 'primary',
  onClick,
  href,
  className = '',
  style = {},
  ariaLabel,
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18 })
  const springY = useSpring(y, { stiffness: 260, damping: 18 })
  const [hovered, setHovered] = useState(false)

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * 0.25)
    y.set(dy * 0.25)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }

  const isPrimary = variant === 'primary'

  const baseStyle = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.55rem',
    padding: '0.92rem 1.72rem',
    borderRadius: 'var(--radius-pill)',
    border: isPrimary ? '1px solid var(--accent-primary)' : '1px solid var(--border-strong)',
    backgroundColor: isPrimary ? 'var(--accent-primary)' : 'var(--bg-elevated)',
    color: isPrimary ? '#ffffff' : 'var(--text-primary)',
    fontWeight: 600,
    fontSize: '0.92rem',
    overflow: 'hidden',
    x: springX,
    y: springY,
    boxShadow: hovered ? 'var(--shadow-soft)' : 'var(--shadow-card)',
    transition: 'box-shadow 0.3s ease',
    ...style,
  }

  const inner = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          y: hovered ? '0%' : '105%',
          scale: hovered ? 1.05 : 0.95,
        }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: isPrimary ? 'var(--text-primary)' : 'var(--accent-primary)',
          borderRadius: 'var(--radius-pill)',
          zIndex: 0,
        }}
      />
      <motion.span
        animate={{ x: hovered ? 2 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: hovered
            ? isPrimary
              ? 'var(--bg-primary)'
              : '#ffffff'
            : isPrimary
              ? '#ffffff'
              : 'var(--text-primary)',
          transition: 'color 0.25s ease',
        }}
      >
        {children}
      </motion.span>
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        className={className}
        style={baseStyle}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={className}
      style={baseStyle}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
    >
      {inner}
    </motion.button>
  )
}

/* --------------------------------------------------------------------------
   6. WARM EDITORIAL CARD (3D UNFOLD ENTRANCE + HOVER LIFT)
   -------------------------------------------------------------------------- */
export function WarmCard({ children, className = '', style = {}, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      className={`editorial-card ${className}`}
      style={{ transformPerspective: 900, ...style }}
    >
      {children}
    </motion.div>
  )
}

/* --------------------------------------------------------------------------
   7. CURTAIN-REVEAL PRINT FRAME (DIAGONAL / VERTICAL WIPE + 3D TILT)
   -------------------------------------------------------------------------- */
export function EditorialPrintFrame({
  children,
  className = '',
  style = {},
  onClick,
  delay = 0,
}) {
  const ref = useRef(null)
  const xPct = useMotionValue(0)
  const yPct = useMotionValue(0)

  const rotateX = useSpring(useTransform(yPct, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(xPct, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  })

  const handleMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    xPct.set((e.clientX - rect.left) / rect.width - 0.5)
    yPct.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    xPct.set(0)
    yPct.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, clipPath: 'inset(14% 6% 14% 6% round 22px)', scale: 0.96 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={{
        position: 'relative',
        transformPerspective: 1100,
        rotateX,
        rotateY,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-elevated)',
        boxShadow: 'var(--shadow-card)',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}
