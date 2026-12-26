import React, { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'

/* ══════════════════════════════════════════════════════════════════
   CANVAS ENGINE  –  Editorial Light Mode (White / Jet Black / Signal Red)
   ══════════════════════════════════════════════════════════════════ */
class IntroEngine {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx    = canvas.getContext('2d')
    this.W = this.H = 0
    this.t = 0
    this.raf = null

    /* state buckets */
    this.fog        = []
    this.micro      = []   // subtle floating ink & red motes
    this.bursts     = []   // impact burst particles
    this.streaks    = []   // accent streaks on letters
    this.shockwave  = null
    this.lightBeam  = { alpha: 0, width: 0 }
    this.floor      = { alpha: 0 }
    this.flashAlpha = 0
    this.shakeX     = 0
    this.shakeY     = 0

    this._resize()
    this._seedFog()
    this._seedMicro()
  }

  /* ── resize (DPR-aware for sharp desktop & mobile rendering) ── */
  _resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.dpr = dpr
    this.W = window.innerWidth
    this.H = window.innerHeight
    this.canvas.width = Math.round(this.W * dpr)
    this.canvas.height = Math.round(this.H * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  /* ── soft editorial washes ──────────────────────────────────── */
  _seedFog() {
    this.fog = Array.from({ length: 6 }, () => ({
      x: Math.random(), y: 0.25 + Math.random() * 0.55,
      r: 0.18 + Math.random() * 0.22,
      alpha: 0.025 + Math.random() * 0.02,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: (Math.random() - 0.5) * 0.00004,
      phase: Math.random() * Math.PI * 2,
    }))
  }

  /* ── subtle micro motes ─────────────────────────────────────── */
  _seedMicro() {
    this.micro = Array.from({ length: 64 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00022,
      vy: -(Math.random() * 0.00032 + 0.00008),
      r: Math.random() * 1.3 + 0.3,
      life: Math.random(), decay: Math.random() * 0.0022 + 0.0008,
      isRed: i % 4 === 0,
    }))
  }

  /* ── spawn impact burst ─────────────────────────────────────── */
  spawnBurst(cx, cy, count = 110) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = Math.random() * 6.5 + 1.5
      const isSpark = Math.random() < 0.35
      this.bursts.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * (isSpark ? 0.42 : 1),
        r: isSpark ? Math.random() * 1.3 + 0.4 : Math.random() * 2.6 + 0.6,
        life: 1,
        decay: Math.random() * 0.025 + 0.013,
        isSpark,
        isRed: i % 2 === 0,
      })
    }
  }

  /* ── spawn shockwave ────────────────────────────────────────── */
  spawnShockwave(cx, cy) {
    this.shockwave = { cx, cy, r: 0, maxR: Math.max(this.W, this.H) * 0.55, life: 1 }
  }

  /* ── spawn letter streaks ───────────────────────────────────── */
  spawnStreak(x, y) {
    for (let i = 0; i < 6; i++) {
      this.streaks.push({
        x, y: y + (Math.random() - 0.5) * 40,
        vx: (Math.random() * 4 + 2) * (Math.random() < 0.5 ? 1 : -1),
        vy: (Math.random() - 0.5) * 1.5,
        len: Math.random() * 60 + 20,
        life: 1, decay: Math.random() * 0.06 + 0.04,
        alpha: Math.random() * 0.55 + 0.25,
        isRed: i % 2 === 0,
      })
    }
  }

  /* ── flash ──────────────────────────────────────────────────── */
  flash(alpha = 0.22) { this.flashAlpha = alpha }

  /* ── shake ──────────────────────────────────────────────────── */
  shake(intensity = 8) {
    const tl = gsap.timeline()
    for (let i = 0; i < 6; i++) {
      tl.to(this, {
        shakeX: (Math.random() - 0.5) * intensity,
        shakeY: (Math.random() - 0.5) * intensity,
        duration: 0.04, ease: 'none',
      })
    }
    tl.to(this, { shakeX: 0, shakeY: 0, duration: 0.06 })
  }

  /* ── main draw ──────────────────────────────────────────────── */
  draw() {
    this.t += 0.016
    const { ctx, W, H } = this

    ctx.save()
    ctx.translate(this.shakeX, this.shakeY)
    ctx.clearRect(-20, -20, W + 40, H + 40)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(-20, -20, W + 40, H + 40)

    this._drawEditorialGrid()
    this._drawFog()
    this._drawMicro()
    this._drawLightBeam()
    this._drawFloor()
    this._drawShockwave()
    this._drawBursts()
    this._drawStreaks()
    this._drawFlash()

    ctx.restore()
  }

  _drawEditorialGrid() {
    const { ctx, W, H } = this
    // Fine dot grid matching BackgroundScene light mode
    const step = W < 640 ? 28 : 38
    ctx.fillStyle = 'rgba(10, 10, 10, 0.065)'
    for (let x = step / 2; x < W; x += step) {
      for (let y = step / 2; y < H; y += step) {
        ctx.beginPath()
        ctx.arc(x, y, 1, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Subtle editorial red diagonal accent lines (top-right)
    ctx.save()
    ctx.strokeStyle = 'rgba(232, 24, 12, 0.045)'
    ctx.lineWidth = 1
    const gap = W < 640 ? 52 : 80
    for (let i = 0; i < 8; i++) {
      const offset = i * gap
      ctx.beginPath()
      ctx.moveTo(W * 0.48 + offset, 0)
      ctx.lineTo(W + offset, H * 0.45)
      ctx.stroke()
    }
    ctx.restore()
  }

  _drawFog() {
    const { ctx, W, H, t } = this
    for (const f of this.fog) {
      f.x += f.vx; f.y += f.vy
      if (f.x < -f.r) f.x = 1 + f.r
      if (f.x > 1 + f.r) f.x = -f.r
      const pulse = Math.sin(t * 0.4 + f.phase) * 0.3 + 0.7
      const g = ctx.createRadialGradient(
        f.x * W, f.y * H, 0,
        f.x * W, f.y * H, f.r * W
      )
      g.addColorStop(0, `rgba(232, 24, 12, ${(f.alpha * pulse).toFixed(4)})`)
      g.addColorStop(1, 'rgba(232, 24, 12, 0)')
      ctx.beginPath()
      ctx.arc(f.x * W, f.y * H, f.r * W, 0, Math.PI * 2)
      ctx.fillStyle = g
      ctx.fill()
    }
  }

  _drawMicro() {
    const { ctx, W, H } = this
    for (const p of this.micro) {
      p.x += p.vx; p.y += p.vy; p.life -= p.decay
      if (p.life <= 0 || p.y < -0.02) {
        p.x = Math.random(); p.y = 1.05
        p.life = Math.random() * 0.5 + 0.3
      }
      ctx.beginPath()
      ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.isRed
        ? `rgba(232, 24, 12, ${Math.max(0, p.life * 0.28).toFixed(3)})`
        : `rgba(10, 10, 10, ${Math.max(0, p.life * 0.2).toFixed(3)})`
      ctx.fill()
    }
  }

  _drawLightBeam() {
    const { ctx, W, H } = this
    const lb = this.lightBeam
    if (lb.alpha <= 0) return
    const cx = W / 2
    const g = ctx.createLinearGradient(cx, 0, cx, H * 0.72)
    g.addColorStop(0, `rgba(232, 24, 12, ${(lb.alpha * 0.24).toFixed(3)})`)
    g.addColorStop(0.45, `rgba(232, 24, 12, ${(lb.alpha * 0.08).toFixed(3)})`)
    g.addColorStop(1, 'rgba(232, 24, 12, 0)')
    ctx.beginPath()
    ctx.moveTo(cx - lb.width * 0.5, 0)
    ctx.lineTo(cx + lb.width * 0.5, 0)
    ctx.lineTo(cx + lb.width * 2.5, H * 0.72)
    ctx.lineTo(cx - lb.width * 2.5, H * 0.72)
    ctx.closePath()
    ctx.fillStyle = g
    ctx.fill()
  }

  _drawFloor() {
    const { ctx, W, H } = this
    if (this.floor.alpha <= 0) return
    const cy = H * 0.62
    const g = ctx.createLinearGradient(0, cy, 0, cy + H * 0.18)
    g.addColorStop(0, `rgba(10, 10, 10, ${(this.floor.alpha * 0.08).toFixed(3)})`)
    g.addColorStop(1, 'rgba(10, 10, 10, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, cy, W, H * 0.18)
    // crisp editorial floor hairline
    ctx.beginPath()
    ctx.moveTo(W * 0.1, cy); ctx.lineTo(W * 0.9, cy)
    ctx.strokeStyle = `rgba(232, 24, 12, ${(this.floor.alpha * 0.35).toFixed(3)})`
    ctx.lineWidth = 1
    ctx.stroke()
  }

  _drawShockwave() {
    const { ctx } = this
    const sw = this.shockwave
    if (!sw || sw.life <= 0) return
    sw.r += (sw.maxR - sw.r) * 0.09
    sw.life -= 0.028
    const a = Math.max(0, sw.life * 0.55)
    // outer signal-red ring
    ctx.beginPath()
    ctx.arc(sw.cx, sw.cy, sw.r, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(232, 24, 12, ${a.toFixed(3)})`
    ctx.lineWidth = 2.5 * sw.life
    ctx.stroke()
    // inner jet-black ring
    ctx.beginPath()
    ctx.arc(sw.cx, sw.cy, sw.r * 0.6, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(10, 10, 10, ${(a * 0.45).toFixed(3)})`
    ctx.lineWidth = 1
    ctx.stroke()
  }

  _drawBursts() {
    const { ctx } = this
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i]
      b.x += b.vx; b.y += b.vy
      b.vy += b.isSpark ? 0.06 : 0.14
      b.vx *= 0.97
      b.life -= b.decay
      if (b.life <= 0) { this.bursts.splice(i, 1); continue }
      const a = Math.max(0, b.life)
      const rgb = b.isRed ? '232, 24, 12' : '10, 10, 10'
      if (b.isSpark) {
        ctx.beginPath()
        ctx.moveTo(b.x, b.y)
        ctx.lineTo(b.x - b.vx * 4, b.y - b.vy * 4)
        ctx.strokeStyle = `rgba(${rgb}, ${(a * 0.72).toFixed(3)})`
        ctx.lineWidth = b.r
        ctx.stroke()
      } else {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2)
        g.addColorStop(0, `rgba(${rgb}, ${(a * 0.85).toFixed(3)})`)
        g.addColorStop(1, `rgba(${rgb}, 0)`)
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r * 2, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      }
    }
  }

  _drawStreaks() {
    const { ctx } = this
    for (let i = this.streaks.length - 1; i >= 0; i--) {
      const s = this.streaks[i]
      s.x += s.vx; s.y += s.vy; s.life -= s.decay
      if (s.life <= 0) { this.streaks.splice(i, 1); continue }
      const a = Math.max(0, s.life * s.alpha)
      const rgb = s.isRed ? '232, 24, 12' : '10, 10, 10'
      ctx.beginPath()
      ctx.moveTo(s.x, s.y)
      ctx.lineTo(s.x - s.vx * (s.len / Math.abs(s.vx)), s.y)
      const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 8, s.y)
      g.addColorStop(0, `rgba(${rgb}, ${a.toFixed(3)})`)
      g.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.strokeStyle = g
      ctx.lineWidth = 1.4
      ctx.stroke()
    }
  }

  _drawFlash() {
    if (this.flashAlpha <= 0) return
    this.flashAlpha = Math.max(0, this.flashAlpha - 0.04)
    const { ctx, W, H } = this
    ctx.fillStyle = `rgba(232, 24, 12, ${this.flashAlpha.toFixed(3)})`
    ctx.fillRect(0, 0, W, H)
  }

  start() {
    const loop = () => { this.draw(); this.raf = requestAnimationFrame(loop) }
    loop()
  }

  destroy() {
    cancelAnimationFrame(this.raf)
  }
}

/* ══════════════════════════════════════════════════════════════════
   SUBTLE PAPER GRAIN  (separate canvas, light editorial texture)
   ══════════════════════════════════════════════════════════════════ */
function useFilmGrain(ref) {
  useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d'); let raf
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight }
    const tick = () => {
      const { width: W, height: H } = c
      const img = ctx.createImageData(W, H); const d = img.data
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0
        d[i] = d[i+1] = d[i+2] = v
        d[i+3] = (Math.random() * 12) | 0
      }
      ctx.putImageData(img, 0, 0)
      raf = requestAnimationFrame(tick)
    }
    resize(); tick()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [ref])
}

/* ══════════════════════════════════════════════════════════════════
   LIGHT SWEEP  (Signal-red & luminous highlight across the name)
   ══════════════════════════════════════════════════════════════════ */
function LightSweep({ active }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 12, pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, bottom: 0,
        width: '35%',
        background: 'linear-gradient(105deg, transparent 30%, rgba(232, 24, 12, 0.12) 50%, transparent 70%)',
        transform: 'skewX(-12deg)',
        left: active ? '120%' : '-40%',
        transition: active ? 'left 1.1s cubic-bezier(0.22,1,0.36,1)' : 'none',
      }}/>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export function CinematicIntro({ onComplete }) {
  const [visible,   setVisible]   = useState(true)
  const [sweep,     setSweep]     = useState(false)

  const rootRef    = useRef(null)
  const canvasRef  = useRef(null)
  const grainRef   = useRef(null)
  const bangRef    = useRef(null)
  const nameRef    = useRef(null)
  const subtitleRef= useRef(null)
  const engineRef  = useRef(null)
  const tlRef      = useRef(null)

  useFilmGrain(grainRef)

  /* ── exit helper ─────────────────────────────────────────────── */
  const doExit = useCallback(() => {
    gsap.to(rootRef.current, {
      opacity: 0, scale: 1.03, duration: 0.9, ease: 'power2.inOut',
      onComplete: () => { setVisible(false); onComplete() },
    })
  }, [onComplete])

  /* ── main timeline ───────────────────────────────────────────── */
  useEffect(() => {
    if (!visible) return

    const engine = new IntroEngine(canvasRef.current)
    engineRef.current = engine
    engine.start()

    const handleResize = () => engine._resize()
    window.addEventListener('resize', handleResize)

    const tl = gsap.timeline()
    tlRef.current = tl

    const W = window.innerWidth
    const H = window.innerHeight
    const cx = W / 2, cy = H / 2

    /* ── SCENE 1: atmosphere build (0 – 1.4s) ── */
    tl.to(engine.lightBeam, { alpha: 1, width: 18, duration: 1.1, ease: 'power2.in' }, 0.1)
    tl.to(engine.lightBeam, { width: 6, duration: 0.5, ease: 'power2.out' }, 1.0)

    /* ── SCENE 2: ! drop (1.4 – 2.8s) ── */
    tl.set(bangRef.current, { opacity: 0, y: -H * 0.55, scale: 0.7, filter: 'blur(6px)' }, 1.2)
    tl.to(bangRef.current, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.3, ease: 'power2.out' }, 1.35)
    tl.to(bangRef.current, {
      y: 0, duration: 0.68,
      ease: 'power3.in',
    }, 1.65)
    tl.to(bangRef.current, { y: -14, duration: 0.12, ease: 'power2.out' }, 2.33)
    tl.to(bangRef.current, { y: 0,   duration: 0.18, ease: 'bounce.out' }, 2.45)

    tl.add(() => {
      engine.flash(0.18)
      engine.shake(10)
      const rect = bangRef.current?.getBoundingClientRect()
      const bx = rect ? rect.left + rect.width / 2 : cx
      const by = rect ? rect.top  + rect.height / 2 : cy
      engine.spawnBurst(bx, by, 115)
      engine.spawnShockwave(bx, by)
      gsap.to(engine.floor, { alpha: 1, duration: 0.4, ease: 'power2.out' })
    }, 2.33)

    tl.to(bangRef.current, {
      textShadow: '0 10px 45px rgba(232, 24, 12, 0.55)',
      scale: 1.22, duration: 0.1, ease: 'power4.out',
    }, 2.33)
    tl.to(bangRef.current, {
      textShadow: '0 4px 18px rgba(232, 24, 12, 0.25)',
      scale: 1, duration: 0.35, ease: 'elastic.out(1,0.55)',
    }, 2.43)

    /* ── SCENE 3: ! → SATHYAPRIYA morph (2.75 – 4.4s) ── */
    tl.to(engine.lightBeam, { alpha: 0, duration: 0.4 }, 2.7)

    tl.to(bangRef.current, {
      opacity: 0, scaleX: 2.2, scaleY: 0.05,
      filter: 'blur(8px)',
      duration: 0.32, ease: 'power3.in',
    }, 2.75)

    tl.set(nameRef.current, { opacity: 1 }, 2.75)

    const letters = nameRef.current
      ? Array.from(nameRef.current.querySelectorAll('.ci4-letter'))
      : []

    letters.forEach((el, i) => {
      const startT = 2.82 + i * 0.095
      tl.set(el, {
        opacity: 0,
        x: i === 0 ? 0 : -18,
        scaleY: 1.6,
        filter: 'blur(10px)',
        transformOrigin: 'bottom center',
      }, 0)
      tl.to(el, {
        opacity: 1, x: 0, scaleY: 1, filter: 'blur(0px)',
        duration: 0.42, ease: 'expo.out',
      }, startT)
      tl.add(() => {
        const r = el.getBoundingClientRect()
        engine.spawnStreak(r.left + r.width / 2, r.top + r.height / 2)
      }, startT)
    })

    const nameEnd = 2.82 + (letters.length - 1) * 0.095 + 0.42

    /* ── SCENE 4: final brand reveal (nameEnd – nameEnd+2.2s) ── */
    tl.add(() => setSweep(true), nameEnd + 0.15)

    tl.to(nameRef.current, {
      scale: 1.03, duration: 0.35, ease: 'power1.out', yoyo: true, repeat: 1,
    }, nameEnd + 0.1)

    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: 16, letterSpacing: '0.55em' },
      { opacity: 1, y: 0, letterSpacing: '0.28em', duration: 0.75, ease: 'power2.out' },
      nameEnd + 0.45
    )

    tl.to(engine.floor, { alpha: 0, duration: 0.8 }, nameEnd + 0.3)

    tl.add(doExit, nameEnd + 2.2)

    return () => {
      tl.kill()
      engine.destroy()
      window.removeEventListener('resize', handleResize)
    }
  }, [visible, doExit])

  if (!visible) return null

  const NAME = 'SATHYAPRIYA'

  return (
    <div ref={rootRef} style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: '#ffffff', overflow: 'hidden',
      fontFamily: "'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,sans-serif",
    }}>

      {/* Scene canvas */}
      <canvas ref={canvasRef} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block',
      }}/>

      {/* Subtle paper grain */}
      <canvas ref={grainRef} style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 4, mixBlendMode: 'multiply', opacity: 0.25,
      }}/>

      {/* Light sweep */}
      <LightSweep active={sweep} />

      {/* Editorial Corner brackets */}
      {['tl','tr','bl','br'].map(p => (
        <span key={p} style={{
          position: 'absolute', zIndex: 8,
          width: 'clamp(20px,2.8vw,38px)', height: 'clamp(20px,2.8vw,38px)',
          opacity: 0, animation: 'ci4-fadein 0.6s 0.5s ease forwards',
          ...(p==='tl'&&{top:'clamp(12px,2vw,24px)',left:'clamp(12px,2vw,24px)',borderTop:'1.5px solid rgba(10,10,10,0.22)',borderLeft:'1.5px solid rgba(10,10,10,0.22)'}),
          ...(p==='tr'&&{top:'clamp(12px,2vw,24px)',right:'clamp(12px,2vw,24px)',borderTop:'1.5px solid rgba(10,10,10,0.22)',borderRight:'1.5px solid rgba(10,10,10,0.22)'}),
          ...(p==='bl'&&{bottom:'clamp(12px,2vw,24px)',left:'clamp(12px,2vw,24px)',borderBottom:'1.5px solid rgba(10,10,10,0.22)',borderLeft:'1.5px solid rgba(10,10,10,0.22)'}),
          ...(p==='br'&&{bottom:'clamp(12px,2vw,24px)',right:'clamp(12px,2vw,24px)',borderBottom:'1.5px solid rgba(10,10,10,0.22)',borderRight:'1.5px solid rgba(10,10,10,0.22)'}),
        }}/>
      ))}

      {/* Falling ! (Signal Red Accent) */}
      <div ref={bangRef} style={{
        position: 'absolute', inset: 0, zIndex: 9,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none', opacity: 0,
      }}>
        <span style={{
          fontSize: 'clamp(5.5rem,20vw,15rem)',
          fontWeight: 900, color: '#e8180c', lineHeight: 1,
          display: 'block', userSelect: 'none',
          textShadow: '0 6px 26px rgba(232, 24, 12, 0.25)',
          letterSpacing: '-0.02em',
        }}>!</span>
      </div>

      {/* SATHYAPRIYA name (Jet Black Editorial Ink — responsive desktop & mobile) */}
      <div ref={nameRef} style={{
        position: 'absolute', inset: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        paddingInline: 'clamp(0.75rem, 3vw, 2rem)',
        gap: 0, opacity: 0, pointerEvents: 'none',
      }}>
        {NAME.split('').map((ch, i) => (
          <span key={i} className="ci4-letter" style={{
            display: 'inline-block',
            fontSize: 'clamp(1.65rem, 8vw, 9.2rem)',
            fontWeight: 900, color: '#0a0a0a', lineHeight: 1,
            letterSpacing: 'clamp(0.015em, 0.35vw, 0.045em)',
            textShadow: '0 10px 30px rgba(10, 10, 10, 0.08)',
            transformStyle: 'preserve-3d',
          }}>{ch}</span>
        ))}
      </div>

      {/* Subtitle */}
      <p ref={subtitleRef} style={{
        position: 'absolute',
        bottom: 'clamp(2rem, 7vh, 4rem)',
        left: 0, right: 0, zIndex: 11, margin: 0,
        paddingInline: '1rem',
        textAlign: 'center',
        fontSize: 'clamp(0.6rem, 2vw, 0.8rem)',
        fontWeight: 600,
        color: '#e8180c',
        letterSpacing: '0.24em',
        textTransform: 'uppercase',
        opacity: 0,
      }}>VLSI ENGINEER · LABVIEW DEVELOPER</p>

      {/* Signal-red progress hairline */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '2px', zIndex: 13,
        background: 'linear-gradient(90deg,transparent,#e8180c,transparent)',
        transformOrigin: 'left center', transform: 'scaleX(0)',
        animation: 'ci4-progress 7s 0.3s linear forwards',
      }}/>

      <style>{`
        @keyframes ci4-fadein  { to { opacity: 1; } }
        @keyframes ci4-progress { to { transform: scaleX(1); } }
      `}</style>
    </div>
  )
}
