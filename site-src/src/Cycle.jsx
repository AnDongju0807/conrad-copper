import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useMotion } from './lib/motion.jsx'
import { Kicker, SPRING } from './ui.jsx'
import { ModelAfter } from './Sections.jsx'

const CycleScene3D = lazy(() => import('./scenes/CycleScene3D.jsx'))

/* written by the scroll timeline (App), read by the 3D scene every frame */
export const cycleProgress = { current: 0 }

export const STEPS = [
  {
    id: 'LOAD', img: 'cycle-1-load', title: 'Dilute Cu stream in',
    text: 'Plating rinse, PCB etchant or mine drainage runs over resin that already carries GST-MT2A.',
    alt: 'A clear column packed with amber resin beads, pale blue-green copper-bearing water pouring in from above.',
  },
  {
    id: 'CAPTURE', img: 'cycle-2-capture', title: 'Cu(I)–thiolate clusters',
    text: 'Cysteine sulfurs hold the metal. Cu(II) is reduced to Cu(I) as it binds, so no reductant is added.',
    alt: 'Macro view of amber resin beads covered in fine teal protein filaments holding glowing copper spheres.',
  },
  {
    id: 'RECOVER', img: 'cycle-3-recover', title: 'Cu-rich eluate out',
    text: '10 mM glutathione releases the protein together with its copper, in a small volume.',
    alt: 'A glowing copper-amber droplet falling from a column outlet into a small vial of concentrated eluate.',
  },
  {
    id: 'RELOAD', img: 'cycle-4-reload', title: 'Same resin, new protein',
    text: <>Fresh <em>E. coli</em> lysate recharges the same resin. No purification step is needed.</>,
    alt: 'The same column of clean amber resin beads with cloudy pale teal bacterial lysate pouring onto them.',
  },
]

function StepImg({ s }) {
  return (
    <img
      src={`assets/images/web/${s.img}-800.webp`}
      srcSet={`assets/images/web/${s.img}-800.webp 800w, assets/images/web/${s.img}-1254.webp 1254w`}
      sizes="(max-width: 820px) 40vw, 260px"
      width="800" height="800" alt={s.alt} loading="lazy" decoding="async"
    />
  )
}

const Intro = () => (
  <>
    <Kicker n="03">Innovation model</Kicker>
    <h2 data-split>Replace the protein, not the resin</h2>
    <p className="lede" data-reveal>
      Four steps, and the fourth one is the point. Glutathione resin holds a GST-tagged protein
      reversibly, so when the protein layer is spent we strip it and reload from crude bacterial
      lysate — no purification step, same resin, next cycle.
    </p>
  </>
)

/* ---------------- read mode: the cycle as a static figure ---------------- */
function CycleStatic() {
  return (
    <div className="wrap">
      <Intro />
      <figure className="cyc-static">
        <ol className="cyc-grid">
          {STEPS.map((s, i) => (
            <li key={s.id} className={'cyc-card' + (i === 3 ? ' accent' : '')}>
              <div className="cyc-thumb"><StepImg s={s} /><span className="cyc-no">{i + 1} · {s.id}</span></div>
              <div className="cyc-body"><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="cyc-pill"><b>THE RESIN NEVER LEAVES</b><span>only the protein layer is renewed, cycle after cycle</span></div>
      </figure>
    </div>
  )
}

/* ---------------- cinema mode: pinned scene with 3D + horizontal track ---------------- */
function CycleCinema() {
  const { paused, lowPower } = useMotion()
  const [stage, setStage] = useState(0)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const [backend, setBackend] = useState(null)
  const [failed, setFailed] = useState(false)
  const pinRef = useRef(null)

  // lazy-load the 3D bundle shortly before the scene arrives; stop rendering when off screen
  useEffect(() => {
    const el = pinRef.current
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '150% 0px' })
    const vis = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '10% 0px' })
    near.observe(el); vis.observe(el)
    return () => { near.disconnect(); vis.disconnect() }
  }, [])

  // stage label follows the scroll-driven progress
  useEffect(() => {
    let raf
    const tick = () => {
      const s = Math.min(3, Math.floor(cycleProgress.current + 0.0001))
      setStage((prev) => (prev === s ? prev : s))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="cyc-pin" ref={pinRef} data-cycle-pin>
      <div className="cyc-canvas-wrap" aria-hidden="true">
        {near && !failed && (
          <Suspense fallback={null}>
            <CycleScene3D
              progress={cycleProgress}
              paused={paused}
              active={inView}
              quality={lowPower ? 'low' : 'high'}
              onBackend={setBackend}
              onFail={() => setFailed(true)}
            />
          </Suspense>
        )}
        {failed && (
          <div className="cyc-fallback">
            {STEPS.map((s, i) => (
              <img key={s.id} className={i === stage ? 'on' : ''} src={`assets/images/web/${s.img}-800.webp`} alt="" />
            ))}
          </div>
        )}
      </div>

      <div className="cyc-head wrap">
        <Intro />
      </div>

      <div className="cyc-stage-word" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={stage}
            initial={{ y: '60%', opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-60%', opacity: 0, filter: 'blur(8px)' }}
            transition={SPRING}
          >
            <i>{String(stage + 1).padStart(2, '0')}</i>{STEPS[stage].id}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="cyc-ticks" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s.id} className={i <= stage ? 'on' : ''}><i />{s.id}</span>
        ))}
      </div>

      <div className="cyc-track-viewport">
        <ol className="cyc-track" data-cycle-track>
          {STEPS.map((s, i) => (
            <li key={s.id} className={'cyc-panel' + (i === stage ? ' live' : '') + (i === 3 ? ' accent' : '')}>
              <div className="cyc-thumb"><StepImg s={s} /></div>
              <div className="cyc-body">
                <span className="cyc-no">{i + 1} · {s.id}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
          <li className="cyc-panel cyc-panel-end">
            <div className="cyc-pill"><b>THE RESIN NEVER LEAVES</b><span>only the protein layer is renewed, cycle after cycle</span></div>
          </li>
        </ol>
      </div>

      {backend && <span className="cyc-backend">3D schematic · {backend}</span>}
    </div>
  )
}

export default function Cycle() {
  const { cinema } = useMotion()
  return (
    <section className="scene cycle" id="model" data-scene="model">
      {cinema ? <CycleCinema /> : <CycleStatic />}
      <ModelAfter />
    </section>
  )
}
