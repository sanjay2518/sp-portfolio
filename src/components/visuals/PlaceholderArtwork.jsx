import React from 'react'
import { motion } from 'framer-motion'

/**
 * Responsive visual showcase frame.
 * Renders real photos/diagrams at their exact natural proportions with
 * zero cropping or distortion across mobile, tablet, laptop, and desktop.
 */
export function PlaceholderArtwork({
  variant = 'portrait',
  badge = 'Image Slot',
  aspectRatio = '16/9',
  hovered = false,
  imageSrc = null,
  imageAlt = 'Sathyapriya T',
}) {
  const paletteMap = {
    portrait: {
      bg: '#2c4be2',
      primary: '#b84a32',
      secondary: '#4a6b53',
      soft: '#d9c5ae',
    },
    arch: {
      bg: 'linear-gradient(145deg, #ede5d8 0%, #dfd3c0 100%)',
      primary: '#b84a32',
      secondary: '#8c6d46',
      soft: '#f7f2ea',
    },
    horizon: {
      bg: 'linear-gradient(150deg, #e7ece5 0%, #d4dfd2 100%)',
      primary: '#4a6b53',
      secondary: '#b84a32',
      soft: '#f5f8f4',
    },
    still: {
      bg: 'linear-gradient(145deg, #f2e8dc 0%, #e5d4bf 100%)',
      primary: '#9e5332',
      secondary: '#6b7d65',
      soft: '#faf4ec',
    },
    studio: {
      bg: 'linear-gradient(150deg, #eae3d9 0%, #d9cfc1 100%)',
      primary: '#785a40',
      secondary: '#b84a32',
      soft: '#f7f3ed',
    },
  }

  const pal = paletteMap[variant] || paletteMap.arch
  const containerBg = imageSrc
    ? variant === 'portrait'
      ? '#2c4be2'
      : '#12161a'
    : pal.bg

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: aspectRatio === 'auto' ? '100%' : undefined,
        aspectRatio: aspectRatio === 'auto' ? undefined : aspectRatio,
        overflow: 'hidden',
        background: containerBg,
      }}
    >
      {/* Gentle Hover Zoom Layer */}
      <motion.div
        animate={{
          scale: hovered ? (imageSrc ? 1.025 : 1.055) : 1,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              objectPosition: 'center center',
              display: 'block',
            }}
          />
        ) : (
          <>
            {variant === 'portrait' && <PortraitEditorial pal={pal} />}
            {variant === 'arch' && <ArchEditorial pal={pal} />}
            {variant === 'horizon' && <HorizonEditorial pal={pal} />}
            {variant === 'still' && <StillLifeEditorial pal={pal} />}
            {variant === 'studio' && <StudioWindowEditorial pal={pal} />}
          </>
        )}
      </motion.div>

      {/* Soft Sunlit Glint on Hover */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: hovered ? 0.28 : 0,
        }}
        transition={{ duration: 0.45 }}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.35) 0%, transparent 55%)',
          pointerEvents: 'none',
        }}
      />

      {/* Clean Responsive Paper Label */}
      {badge && (
        <div
          style={{
            position: 'absolute',
            left: 'clamp(0.55rem, 2vw, 1rem)',
            bottom: 'clamp(0.55rem, 2vw, 1rem)',
            maxWidth: 'calc(100% - 1.5rem)',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: 'clamp(0.24rem, 0.8vw, 0.36rem) clamp(0.55rem, 1.5vw, 0.85rem)',
              borderRadius: '999px',
              background: 'rgba(250, 246, 240, 0.92)',
              border: '1px solid rgba(31, 28, 24, 0.14)',
              color: '#1f1c18',
              fontSize: 'clamp(0.64rem, 1.6vw, 0.74rem)',
              fontWeight: 600,
              boxShadow: '0 4px 12px rgba(31, 28, 24, 0.12)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '100%',
            }}
          >
            {badge}
          </span>
        </div>
      )}
    </div>
  )
}

function PortraitEditorial({ pal }) {
  return (
    <svg viewBox="0 0 400 460" style={{ width: '80%', height: '80%' }} fill="none">
      <circle cx="285" cy="115" r="46" fill={pal.primary} fillOpacity="0.22" />
      <path
        d="M80 410 V190 C80 112 134 62 200 62 C266 62 320 112 320 190 V410 Z"
        fill={pal.soft}
        fillOpacity="0.55"
        stroke="rgba(31,28,24,0.14)"
        strokeWidth="1.5"
      />
      <circle cx="200" cy="182" r="44" fill={pal.primary} fillOpacity="0.85" />
      <path
        d="M118 378 C118 298 152 256 200 256 C248 256 282 298 282 378 Z"
        fill={pal.secondary}
        fillOpacity="0.82"
      />
    </svg>
  )
}

function ArchEditorial({ pal }) {
  return (
    <svg viewBox="0 0 500 320" style={{ width: '86%', height: '86%' }} fill="none">
      <rect x="75" y="42" width="350" height="236" rx="18" fill={pal.soft} fillOpacity="0.65" />
      <path
        d="M150 278 V158 C150 108 195 76 250 76 C305 76 350 108 350 158 V278 Z"
        fill={pal.primary}
        fillOpacity="0.22"
      />
      <circle cx="250" cy="154" r="44" fill={pal.primary} fillOpacity="0.85" />
      <path d="M120 245 Q250 195 380 245" stroke={pal.secondary} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function HorizonEditorial({ pal }) {
  return (
    <svg viewBox="0 0 500 320" style={{ width: '92%', height: '92%' }} fill="none">
      <circle cx="345" cy="95" r="38" fill={pal.secondary} fillOpacity="0.72" />
      <path
        d="M20 220 Q135 145 255 195 T480 180 V300 H20 Z"
        fill={pal.primary}
        fillOpacity="0.32"
      />
      <path
        d="M20 250 Q165 185 310 225 T480 215 V300 H20 Z"
        fill={pal.primary}
        fillOpacity="0.68"
      />
    </svg>
  )
}

function StillLifeEditorial({ pal }) {
  return (
    <svg viewBox="0 0 500 320" style={{ width: '86%', height: '86%' }} fill="none">
      <rect x="90" y="232" width="320" height="14" rx="7" fill="rgba(31,28,24,0.12)" />
      <path
        d="M185 232 L198 138 C200 124 212 114 226 114 H244 C258 114 270 124 272 138 L285 232 Z"
        fill={pal.primary}
        fillOpacity="0.85"
      />
      <circle cx="322" cy="196" r="36" fill={pal.secondary} fillOpacity="0.78" />
      <path d="M235 114 C235 84 265 65 292 60" stroke={pal.secondary} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="298" cy="58" rx="16" ry="9" transform="rotate(-20 298 58)" fill={pal.secondary} />
    </svg>
  )
}

function StudioWindowEditorial({ pal }) {
  return (
    <svg viewBox="0 0 500 320" style={{ width: '88%', height: '88%' }} fill="none">
      <rect x="115" y="42" width="270" height="236" rx="16" fill={pal.soft} fillOpacity="0.8" stroke="rgba(31,28,24,0.12)" />
      <line x1="250" y1="42" x2="250" y2="278" stroke="rgba(31,28,24,0.12)" strokeWidth="2" />
      <line x1="115" y1="160" x2="385" y2="160" stroke="rgba(31,28,24,0.12)" strokeWidth="2" />
      <circle cx="318" cy="102" r="28" fill={pal.secondary} fillOpacity="0.6" />
      <rect x="142" y="185" width="84" height="68" rx="8" fill={pal.primary} fillOpacity="0.25" />
    </svg>
  )
}
