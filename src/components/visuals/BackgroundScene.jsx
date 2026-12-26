import React, { useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   DARK MODE — PCB Circuit Board
   Green glowing traces, pulsing nodes, signal pulses, oscilloscope, IC chips
   ═══════════════════════════════════════════════════════════════════════════ */
function useDarkCanvas(canvasRef, active) {
  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, W, H
    const NODE_COUNT = 28
    let nodes = []

    function buildNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 3.5 + 1.5,
        pulseT: Math.random() * Math.PI * 2,
        pulseSpeed: 0.012 + Math.random() * 0.018,
      }))
    }

    function drawTraces() {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist > W * 0.28) continue
          const alpha = (1 - dist / (W * 0.28)) * 0.18
          ctx.beginPath()
          ctx.strokeStyle = `rgba(0,255,180,${alpha})`
          ctx.lineWidth = 0.8
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(a.x, b.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const pulses = Array.from({ length: 6 }, () => ({
      ni: Math.floor(Math.random() * NODE_COUNT),
      nj: Math.floor(Math.random() * NODE_COUNT),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.006,
    }))

    function drawPulses() {
      for (const p of pulses) {
        p.t += p.speed
        if (p.t > 1) {
          p.t = 0
          p.ni = Math.floor(Math.random() * NODE_COUNT)
          p.nj = Math.floor(Math.random() * NODE_COUNT)
        }
        const a = nodes[p.ni], b = nodes[p.nj]
        if (!a || !b) continue
        const px = p.t < 0.5 ? a.x : a.x + (b.x - a.x) * ((p.t - 0.5) * 2)
        const py = p.t < 0.5 ? a.y + (b.y - a.y) * (p.t * 2) : b.y
        const grad = ctx.createRadialGradient(px, py, 0, px, py, 7)
        grad.addColorStop(0, 'rgba(0,255,180,0.9)')
        grad.addColorStop(1, 'rgba(0,255,180,0)')
        ctx.beginPath()
        ctx.arc(px, py, 7, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }
    }

    function drawOscilloscope() {
      const y0 = H * 0.82, amp = H * 0.045
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(0,255,180,0.22)'
      ctx.lineWidth = 1.5
      for (let x = 0; x < W; x += 2) {
        const y = y0 + Math.sin((x / W) * Math.PI * 8 + Date.now() * 0.0008) * amp
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(80,180,255,0.14)'
      ctx.lineWidth = 1
      for (let x = 0; x < W; x += 2) {
        const y = y0 + Math.sin((x / W) * Math.PI * 6 + Date.now() * 0.0005 + 1.2) * amp * 0.7
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    function drawICs() {
      const chips = [
        { x: W * 0.08, y: H * 0.12, w: 70, h: 40 },
        { x: W * 0.78, y: H * 0.22, w: 55, h: 32 },
        { x: W * 0.88, y: H * 0.65, w: 65, h: 38 },
        { x: W * 0.05, y: H * 0.72, w: 50, h: 30 },
        { x: W * 0.50, y: H * 0.06, w: 60, h: 35 },
      ]
      for (const c of chips) {
        ctx.strokeStyle = 'rgba(0,255,180,0.12)'
        ctx.lineWidth = 1
        ctx.strokeRect(c.x, c.y, c.w, c.h)
        for (let i = 0; i < 4; i++) {
          const py = c.y + (c.h / 5) * (i + 1)
          ctx.strokeStyle = 'rgba(0,255,180,0.1)'
          ctx.beginPath(); ctx.moveTo(c.x - 8, py); ctx.lineTo(c.x, py); ctx.stroke()
          ctx.beginPath(); ctx.moveTo(c.x + c.w, py); ctx.lineTo(c.x + c.w + 8, py); ctx.stroke()
        }
      }
    }

    function drawNodes() {
      for (const n of nodes) {
        n.pulseT += n.pulseSpeed
        const pulse = (Math.sin(n.pulseT) + 1) / 2
        const alpha = 0.25 + pulse * 0.55
        const r = n.r + pulse * 2.5
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3)
        grad.addColorStop(0, `rgba(0,255,180,${alpha})`)
        grad.addColorStop(1, 'rgba(0,255,180,0)')
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 3, 0, Math.PI * 2)
        ctx.fillStyle = grad; ctx.fill()
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,255,180,${alpha * 0.9})`; ctx.fill()
      }
    }

    function resize() {
      W = canvas.offsetWidth; H = canvas.offsetHeight
      canvas.width = W * devicePixelRatio; canvas.height = H * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
      buildNodes()
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      drawTraces(); drawICs(); drawNodes(); drawPulses(); drawOscilloscope()
      raf = requestAnimationFrame(draw)
    }

    resize(); draw()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [canvasRef, active])
}

/* ═══════════════════════════════════════════════════════════════════════════
   LIGHT MODE — Bold Editorial Magazine
   Pure white, fine dot grid, faint red accent diagonal lines
   ═══════════════════════════════════════════════════════════════════════════ */
function useLightCanvas(canvasRef, active) {
  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, W, H

    function resize() {
      W = canvas.offsetWidth; H = canvas.offsetHeight
      canvas.width = W * devicePixelRatio; canvas.height = H * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)

      // Fine dot grid
      const step = 38
      for (let x = step / 2; x < W; x += step) {
        for (let y = step / 2; y < H; y += step) {
          ctx.beginPath()
          ctx.arc(x, y, 1, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(10,10,10,0.07)'
          ctx.fill()
        }
      }

      // Faint diagonal accent lines (top-right corner)
      ctx.save()
      ctx.strokeStyle = 'rgba(232,24,12,0.04)'
      ctx.lineWidth = 1
      for (let i = 0; i < 8; i++) {
        const offset = i * 80
        ctx.beginPath()
        ctx.moveTo(W * 0.55 + offset, 0)
        ctx.lineTo(W + offset, H * 0.45)
        ctx.stroke()
      }
      ctx.restore()

      // Single thin horizontal rule near top
      ctx.beginPath()
      ctx.moveTo(0, H * 0.08)
      ctx.lineTo(W, H * 0.08)
      ctx.strokeStyle = 'rgba(10,10,10,0.04)'
      ctx.lineWidth = 1
      ctx.stroke()

      raf = requestAnimationFrame(draw)
    }

    resize(); draw()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [canvasRef, active])
}

/* ─── Cursor Spotlight ───────────────────────────────────────────────────── */
function CursorSpotlight({ theme }) {
  const ref = useRef(null)
  const pos = useRef({ x: -999, y: -999 })
  const cur = useRef({ x: -999, y: -999 })
  const raf = useRef(null)

  useEffect(() => {
    const onMove = (e) => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMove, { passive: true })
    function animate() {
      cur.current.x += (pos.current.x - cur.current.x) * 0.07
      cur.current.y += (pos.current.y - cur.current.y) * 0.07
      if (ref.current)
        ref.current.style.transform = `translate(${cur.current.x - 320}px,${cur.current.y - 320}px)`
      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf.current) }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" style={{
      position: 'fixed', top: 0, left: 0,
      width: 640, height: 640, borderRadius: '50%',
      pointerEvents: 'none', zIndex: 3,
      background: theme === 'dark'
        ? 'radial-gradient(circle, rgba(0,255,180,0.04) 0%, transparent 65%)'
        : 'radial-gradient(circle, rgba(232,24,12,0.04) 0%, transparent 65%)',
      willChange: 'transform',
    }} />
  )
}

/* ─── Dark Ambient Glows ─────────────────────────────────────────────────── */
function DarkGlows() {
  return (
    <>
      <div aria-hidden="true" style={{
        position: 'fixed', top: '-14vh', right: '-8vw',
        width: 'clamp(400px,52vw,720px)', height: 'clamp(400px,52vw,720px)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(0,255,180,0.07) 0%, rgba(0,200,140,0.02) 50%, transparent 70%)',
        animation: 'bg-breathe-a 17s ease-in-out infinite',
      }} />
      <div aria-hidden="true" style={{
        position: 'fixed', bottom: '-14vh', left: '-8vw',
        width: 'clamp(360px,46vw,660px)', height: 'clamp(360px,46vw,660px)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(80,180,255,0.08) 0%, rgba(40,120,220,0.02) 50%, transparent 70%)',
        animation: 'bg-breathe-b 21s ease-in-out infinite',
      }} />
    </>
  )
}

/* ─── Light Accent Orbs — editorial red ─────────────────────────────────── */
function LightWashes() {
  return (
    <>
      <div aria-hidden="true" style={{
        position: 'fixed', top: '-8vh', right: '-5vw',
        width: 'clamp(380px,48vw,680px)', height: 'clamp(380px,48vw,680px)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(232,24,12,0.04) 0%, transparent 68%)',
        animation: 'bg-breathe-a 20s ease-in-out infinite',
      }} />
      <div aria-hidden="true" style={{
        position: 'fixed', bottom: '-10vh', left: '-6vw',
        width: 'clamp(340px,44vw,620px)', height: 'clamp(340px,44vw,620px)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(10,10,10,0.025) 0%, transparent 68%)',
        animation: 'bg-breathe-b 24s ease-in-out infinite',
      }} />
    </>
  )
}

/* ─── Main Export ────────────────────────────────────────────────────────── */
export function BackgroundScene({ theme }) {
  const darkRef = useRef(null)
  const lightRef = useRef(null)
  const isDark = theme === 'dark'

  useDarkCanvas(darkRef, isDark)
  useLightCanvas(lightRef, !isDark)

  return (
    <>
      {isDark ? <DarkGlows /> : <LightWashes />}

      <canvas ref={darkRef} aria-hidden="true" style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 1,
        opacity: isDark ? 1 : 0, transition: 'opacity 0.7s ease',
      }} />

      <canvas ref={lightRef} aria-hidden="true" style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 1,
        opacity: isDark ? 0 : 1, transition: 'opacity 0.7s ease',
      }} />

      <CursorSpotlight theme={theme} />
      <div aria-hidden="true" className="paper-grain" style={{ opacity: 0.025, zIndex: 60 }} />

      <style>{`
        @keyframes bg-breathe-a {
          0%,100% { transform: scale(1) translate(0,0); opacity:1; }
          35%      { transform: scale(1.08) translate(2%,-2%); opacity:0.8; }
          68%      { transform: scale(0.94) translate(-1%,1.5%); opacity:0.93; }
        }
        @keyframes bg-breathe-b {
          0%,100% { transform: scale(1) translate(0,0); opacity:1; }
          42%      { transform: scale(1.1) translate(-2%,2%); opacity:0.76; }
          74%      { transform: scale(0.92) translate(1.5%,-1%); opacity:0.9; }
        }
      `}</style>
    </>
  )
}
