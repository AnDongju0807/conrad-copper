import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { AnimatePresence, motion } from 'motion/react'

import { MotionProvider, useMotion } from './lib/motion.jsx'
import ShaderBackground from './ShaderBackground.jsx'
import Cycle, { cycleProgress } from './Cycle.jsx'
import { Band, Brand, Business, Evidence, Footer, Hero, Marquee, Problem, Roadmap, Science, Sources, Story, Team } from './Sections.jsx'
import { Logo, MagneticButton, SPRING } from './ui.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

const SCENES = [
  ['#top', '00', 'Start'],
  ['#story', '01', 'Story'],
  ['#problem', '02', 'Problem'],
  ['#model', '03', 'Innovation'],
  ['#science', '04', 'Science'],
  ['#evidence', '05', 'Evidence'],
  ['#business', '06', 'Business'],
  ['#roadmap', '07', 'Roadmap'],
  ['#team', '08', 'Team'],
  ['#brand', '09', 'Brand'],
  ['#sources', '10', 'Sources'],
]

const lenisRef = { current: null }
const ambient = new Set() // tweens that run on their own; Pause motion pauses them

function jumpTo(hash, reduce) {
  const el = document.querySelector(hash)
  if (!el) return
  const go = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(el, { immediate: true, force: true })
    else el.scrollIntoView({ behavior: 'instant', block: 'start' })
    ScrollTrigger.update()
  }
  // a hard cut between scenes, cross-faded by the View Transitions API
  if (document.startViewTransition && !reduce) document.startViewTransition(go)
  else go()
  history.replaceState(null, '', hash)
}

/* ============================================================ header */
function Header() {
  const { cinema, paused, setPaused, setMode, reduce } = useMotion()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const els = SCENES.map(([h]) => document.querySelector(h)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [cinema])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const go = (h) => (e) => { e.preventDefault(); setOpen(false); jumpTo(h, reduce) }

  return (
    <>
      <div className="progress" aria-hidden="true"><i data-progress /></div>
      <header className="site-head">
        <a className="brand" href="#top" onClick={go('#top')}>
          <Logo />
          <span>CUPRION</span>
        </a>
        <nav className="quicknav" aria-label="Sections">
          {SCENES.slice(1).map(([h, n, label]) => (
            <a key={h} href={h} onClick={go(h)} className={active === h ? 'on' : ''}>
              {label}
              {active === h && <motion.i layoutId="navdot" className="navdot" transition={SPRING} />}
            </a>
          ))}
        </nav>
        <div className="head-ctl">
          <MagneticButton
            className="ctl"
            aria-pressed={!cinema}
            onClick={() => setMode(cinema ? 'read' : 'cinema')}
            title={cinema ? 'Lay the page out as one plain document' : 'Turn the scroll scenes back on'}
          >
            {cinema ? 'Read mode' : 'Cinematic'}
          </MagneticButton>
          <MagneticButton
            className="ctl ctl-pause"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            <span className={'ic ' + (paused ? 'play' : 'pause')} aria-hidden="true" />
            {paused ? 'Play motion' : 'Pause motion'}
          </MagneticButton>
          <MagneticButton className="ctl ctl-index" aria-expanded={open} aria-controls="index-menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Index'}
          </MagneticButton>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="index-menu"
            className="index-menu"
            role="dialog"
            aria-label="Jump to a section"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          >
            <p className="index-hint">Every scene, one click away. Or switch to <button type="button" className="linkish" onClick={() => { setOpen(false); setMode('read') }}>Read mode</button> to see the whole page without scroll effects.</p>
            <ol>
              {SCENES.map(([h, n, label], i) => (
                <motion.li
                  key={h}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ ...SPRING, delay: 0.04 * i }}
                >
                  <a href={h} onClick={go(h)}><span>{n}</span>{label}</a>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ============================================================ scroll scenes */
function useScenes(root) {
  const { cinema, paused, reduce } = useMotion()
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useGSAP(() => {
    const q = (s) => Array.from(root.current.querySelectorAll(s))
    const bar = document.querySelector('[data-progress]')

    // progress bar works in both modes
    gsap.set(bar, { scaleX: 0, transformOrigin: '0 50%' })
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) })

    if (!cinema) { cycleProgress.current = 4; return }

    /* ---- smooth scroll ---- */
    // reduced motion: keep the scenes, drop the inertial smooth scroll
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, smoothWheel: !reduce })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const mm = gsap.matchMedia()

    /* ---- hero: kinetic title ---- */
    const title = root.current.querySelector('[data-hero-title]')
    const split = SplitText.create(title, { type: 'chars,words', charsClass: 'ch' })
    if (reduce) {
      gsap.from([title, ...q('[data-hero-fade], [data-hero-lede]')], { opacity: 0, duration: 0.8, ease: 'power1.out', stagger: 0.08 })
    } else {
      gsap.from(split.chars, { yPercent: 120, rotate: 12, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.018, delay: 0.15 })
      gsap.from('[data-hero-fade], [data-hero-lede]', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.7 })
    }
    gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=60%', scrub: 0.6, pin: true, pinSpacing: true },
    })
      .to(split.words, { yPercent: (i) => -30 - (i % 4) * 22, opacity: 0.08, ease: 'none', stagger: 0.02 }, 0)
      .to('.hero-title', { scale: 0.92, transformOrigin: '0% 50%', ease: 'none' }, 0)
      .to('.hero-foot, .scrollcue', { y: -60, opacity: 0, ease: 'none' }, 0)

    /* ---- headings: masked line reveal ---- */
    q('[data-split]').forEach((el) => {
      const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'ln' })
      gsap.from(s.lines, {
        yPercent: 110, duration: 1.05, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
      })
    })

    /* ---- generic reveals ---- */
    ScrollTrigger.batch(q('[data-reveal]'), {
      start: 'top 90%',
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      onLeaveBack: (els) => gsap.to(els, { y: 40, opacity: 0, duration: 0.4, overwrite: true }),
    })
    gsap.set(q('[data-reveal]'), { y: 40, opacity: 0 })

    /* ---- story: words light up as you read ---- */
    q('[data-scrub-words]').forEach((el) => {
      const s = SplitText.create(el.querySelectorAll('p'), { type: 'words' })
      gsap.fromTo(s.words, { opacity: 0.13 }, {
        opacity: 1, ease: 'none', stagger: 0.02,
        scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
      })
    })

    /* ---- scene curtains: each scene opens out of a rounded frame ---- */
    q('.scene:not(.hero):not(.cycle):not(.roadmap):not(.band)').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(4% 3% 0% 3% round 32px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true },
      })
    })

    /* ---- e-waste band ---- */
    const band = root.current.querySelector('[data-band]')
    gsap.timeline({ scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: true } })
      .fromTo(band.querySelector('.band-media'), { clipPath: 'inset(18% 22% 18% 22% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power1.out', duration: 0.5 }, 0)
      .fromTo(band.querySelector('img'), { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)

    /* ---- parallax photos ---- */
    q('[data-parallax] img').forEach((img) => {
      gsap.fromTo(img, { yPercent: -7, scale: 1.14 }, { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } })
    })

    /* ---- marquees: drift on their own, speed up with scroll velocity ---- */
    q('[data-marquee]').forEach((track, i) => {
      const tw = gsap.to(track, { xPercent: i % 2 ? 50 : -50, repeat: -1, ease: 'none', duration: 34 })
      if (i % 2) gsap.set(track, { xPercent: -50 })
      ambient.add(tw)
      if (pausedRef.current) tw.pause()
      ScrollTrigger.create({
        trigger: track, start: 'top bottom', end: 'bottom top',
        onUpdate: (s) => {
          if (pausedRef.current) return
          const v = Math.min(Math.abs(s.getVelocity()) / 300, 6)
          gsap.to(tw, { timeScale: 1 + v, duration: 0.2, overwrite: true })
          gsap.to(tw, { timeScale: 1, duration: 1.2, delay: 0.2 })
        },
      })
    })

    /* ---- count-ups ---- */
    const fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
    q('[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count)
      const dec = parseInt(el.dataset.decimals || '0', 10)
      const pre = el.dataset.prefix || '', suf = el.dataset.suffix || ''
      const o = { v: 0 }
      gsap.to(o, {
        v: target, duration: 1.6, ease: 'power3.out',
        onUpdate: () => { el.textContent = pre + fmt(o.v, dec) + suf },
        onComplete: () => { el.textContent = pre + fmt(target, dec) + suf },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    /* ---- the cycle: pinned, horizontal, drives the 3D scene ---- */
    const pin = root.current.querySelector('[data-cycle-pin]')
    const track = root.current.querySelector('[data-cycle-track]')
    if (pin && track) {
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
      gsap.timeline({
        scrollTrigger: {
          trigger: pin, start: 'top top', end: () => '+=' + Math.round(innerHeight * 4.2), pin: true, scrub: 0.8,
          invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => { cycleProgress.current = Math.min(4, s.progress * 4.25) },
        },
      })
        .to('.cyc-head', { y: -40, opacity: 0, ease: 'power1.in', duration: 0.12 }, 0.02)
        .fromTo('.cyc-stage-word', { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.06 }, 0.1)
        .fromTo(track, { x: 0 }, { x: () => -dist(), ease: 'none', duration: 1 }, 0)
    }

    /* ---- figure 2: bars grow ---- */
    const chart = root.current.querySelector('#chartfig')
    if (chart) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: chart, start: 'top 75%', once: true } })
      chart.querySelectorAll('.cbar').forEach((r, i) => {
        tl.from(r, { attr: { y: 300, height: 0 }, duration: 1.1, ease: 'power3.out' }, i * 0.11)
      })
      tl.from(chart.querySelectorAll('.vlab, .call'), { opacity: 0, duration: 0.6, stagger: 0.05 }, 0.5)
    }

    /* ---- roadmap: horizontal on wide screens ---- */
    mm.add('(min-width: 821px)', () => {
      const rt = root.current.querySelector('[data-road-track]')
      const fill = root.current.querySelector('[data-road-fill]')
      const dist = () => Math.max(0, rt.scrollWidth - rt.parentElement.clientWidth)
      gsap.timeline({
        scrollTrigger: { trigger: '.road-pin', start: 'top top', end: () => '+=' + Math.round(dist() + innerHeight * 0.6), pin: true, scrub: 0.8, invalidateOnRefresh: true },
      })
        .fromTo(rt, { x: 0 }, { x: () => -dist(), ease: 'none' }, 0)
        .fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
    })

    /* ---- big footer word ---- */
    gsap.fromTo('.foot-big', { yPercent: 40, letterSpacing: '0.2em' }, { yPercent: 0, letterSpacing: '-0.04em', ease: 'none', scrollTrigger: { trigger: '.site-foot', start: 'top bottom', end: 'bottom bottom', scrub: true } })

    // a jump link in the URL lands on its scene once pins have been measured
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (location.hash) {
        const t = document.querySelector(location.hash)
        t && lenis.scrollTo(t, { immediate: true, force: true })
      }
    })

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
      ambient.clear()
      mm.revert()
      split.revert()
    }
  }, { scope: root, dependencies: [cinema], revertOnUpdate: true })

  // Pause motion: freeze ambient tweens and anything animated purely in CSS
  useEffect(() => {
    ambient.forEach((tw) => (paused ? tw.pause() : tw.resume()))
  }, [paused])

  // read mode: plain anchors still work, without smooth scroll
  useEffect(() => {
    if (cinema) return
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView()
  }, [cinema])

  return reduce
}

/* ============================================================ reduced-motion notice
   Cinema is the default for everyone. When the system asks for reduced motion,
   say what was toned down and offer Read mode in one tap. */
function CalmNotice() {
  const { cinema, reduce, setMode } = useMotion()
  const [gone, setGone] = useState(() => {
    try { return localStorage.getItem('cu-calm-ok') === '1' } catch { return false }
  })
  if (!reduce || !cinema || gone) return null
  const keep = () => {
    try { localStorage.setItem('cu-calm-ok', '1') } catch { /* private mode */ }
    setGone(true)
  }
  return (
    <div className="calm-notice" role="region" aria-label="Motion preference">
      <p>Your device asks for less motion, so smooth scrolling and flying titles are off. You can also read the whole page without scroll scenes.</p>
      <div className="calm-actions">
        <button type="button" className="calm-read" onClick={() => setMode('read')}>Switch to Read mode</button>
        <button type="button" className="calm-keep" onClick={keep}>Keep cinematic</button>
      </div>
    </div>
  )
}

/* ============================================================ app */
function Page() {
  const root = useRef(null)
  useScenes(root)
  const { cinema } = useMotion()
  return (
    <div ref={root} className={'page ' + (cinema ? 'is-cinema' : 'is-read')}>
      <ShaderBackground />
      <div className="grain" aria-hidden="true" />
      <Header />
      <CalmNotice />
      <main>
        <Hero />
        <Story />
        <Band />
        <Problem />
        <Marquee words={['LOAD', 'CAPTURE', 'RECOVER', 'RELOAD']} />
        <Cycle />
        <Marquee words={['THE RESIN NEVER LEAVES', 'ONLY THE PROTEIN IS RENEWED']} tone="patina" />
        <Science />
        <Evidence />
        <Business />
        <Roadmap />
        <Team />
        <Brand />
        <Sources />
      </main>
      <Footer />
    </div>
  )
}

// Switching between cinema and read mode remounts the page, so no pinned
// element is ever removed from under a GSAP pin-spacer by React.
function Keyed() {
  const { mode } = useMotion()
  return <Page key={mode} />
}

export default function App() {
  return (
    <MotionProvider>
      <Keyed />
    </MotionProvider>
  )
}
