import { useEffect, useRef, useState } from 'react'
import { useMotion } from './lib/motion.jsx'
import { STEPS } from './Cycle.jsx'
import './cycle-loop.css'

/* The original site's Figure 1 motion cards (four renders + dashed return loop),
   ported as-is and placed under the pinned cinematic scene.
   Overlay coordinates are percent of the square thumb, read off the renders:
     card 1  liquid surface y=37%, pour stream x=50%
     card 2  mesh nodes at (34,30) (59,42) (77,50) (51,73)
     card 3  dropper tip y=28%, vial liquid surface y=70%, x 38-62%
     card 4  liquid surface y=42%, pour stream x=50%
   A spotlight walks the cycle (~2.9 s per card, then the pill). It parks off
   screen, in a background tab and while the pointer is over the cards; the
   Pause button stops it. In read mode under prefers-reduced-motion it waits for Play. */

const FX = [
  <>
    <i className="pour" style={{ left: '47.5%', width: '5%', height: '38%' }} />
    <i className="surf" style={{ left: '34%', top: '33%', width: '32%', height: '8%' }} />
    <i className="bub" style={{ left: '40%', bottom: '14%' }} />
    <i className="bub" style={{ left: '56%', bottom: '10%', animationDelay: '.85s' }} />
    <i className="bub" style={{ left: '48%', bottom: '19%', animationDelay: '1.7s' }} />
  </>,
  <>
    <i className="ion i1" /><i className="ion i2" /><i className="ion i3" /><i className="ion i4" />
    <i className="node" style={{ left: '36.5%', top: '32.5%' }} />
    <i className="node" style={{ left: '61.5%', top: '44.5%', animationDelay: '.5s' }} />
    <i className="node" style={{ left: '79.5%', top: '52.5%', animationDelay: '1s' }} />
    <i className="node" style={{ left: '53.5%', top: '75.5%', animationDelay: '1.5s' }} />
  </>,
  <>
    <i className="drop" />
    <i className="drop" style={{ animationDelay: '1.1s' }} />
    <i className="surf amber" style={{ left: '38%', top: '67%', width: '24%', height: '6%', animationDelay: '.8s' }} />
    <i className="surf amber" style={{ left: '38%', top: '67%', width: '24%', height: '6%', animationDelay: '1.9s' }} />
  </>,
  <>
    <i className="pour" style={{ left: '46.5%', width: '6.5%', height: '43%' }} />
    <i className="surf" style={{ left: '31%', top: '38%', width: '38%', height: '9%' }} />
    <i className="bub" style={{ left: '41%', bottom: '22%', animationDelay: '.3s' }} />
    <i className="bub" style={{ left: '58%', bottom: '17%', animationDelay: '1.4s' }} />
  </>,
]

function readSaved() {
  try { return localStorage.getItem('cyc-motion') } catch { return null }
}

export default function CycleLoopFigure() {
  const { paused, reduce, cinema } = useMotion()
  const figRef = useRef(null)
  const [on, setOn] = useState(() => {
    const s = readSaved()
    // cinema mode plays for everyone; read mode waits for Play under reduced motion
    return s ? s === 'on' : !paused && (cinema || !reduce)
  })
  const [seen, setSeen] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(() => document.hidden)
  const [live, setLive] = useState(-1)

  // the header's global Pause / Resume also drives this figure
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    setOn(!paused)
  }, [paused])

  useEffect(() => {
    const el = figRef.current
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting)
      if (e.isIntersecting) setRevealed(true)
    }, { threshold: 0.2 })
    io.observe(el)
    const vis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis) }
  }, [])

  const run = on && seen && !hidden
  const walking = run && !hovering

  // spotlight walk: card 1 → 4, then the loop pill, then again
  const stepRef = useRef(-1)
  useEffect(() => {
    if (!walking) { setLive(-1); return }
    let timer
    const tick = () => {
      stepRef.current = (stepRef.current + 1) % (STEPS.length + 1)
      setLive(stepRef.current)
      timer = setTimeout(tick, stepRef.current < STEPS.length ? 2900 : 2400)
    }
    // first pass waits for the scroll-in drawing to finish
    timer = setTimeout(tick, stepRef.current < 0 && !reduce ? 2600 : 400)
    return () => clearTimeout(timer)
  }, [walking, reduce])

  const toggle = () => {
    const next = !on
    setOn(next)
    try { localStorage.setItem('cyc-motion', next ? 'on' : 'off') } catch { /* private mode */ }
  }

  const cls = ['lc', revealed && 'in', !on && 'still', on && !run && 'away', on && 'play'].filter(Boolean).join(' ')

  return (
    <div className="wrap lc-wrap">
      <figure className={cls} ref={figRef} aria-label="The four-step cycle as motion cards">
        <div className="lc-bar">
          <button className="lc-toggle" type="button" aria-pressed={on} onClick={toggle}>
            <span className="ic" aria-hidden="true" /><span className="lb">{on ? 'Pause motion' : 'Play the cycle'}</span>
          </button>
        </div>
        <div className="lc-stage">
          <div className="lc-grid" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
            {STEPS.map((s, i) => (
              <div key={s.id} className={'lc-card' + (i === 3 ? ' accent' : '') + (live === i ? ' live' : '')}>
                <div className="lc-thumb">
                  <img
                    src={`assets/images/web/${s.img}-800.webp`}
                    srcSet={`assets/images/web/${s.img}-800.webp 800w, assets/images/web/${s.img}-1254.webp 1254w`}
                    sizes="(max-width: 520px) 92vw, (max-width: 860px) 46vw, 300px"
                    width="800" height="800" loading="lazy" decoding="async" alt={s.alt}
                  />
                  <span className="fx" aria-hidden="true">{FX[i]}</span>
                  <span className="lc-no">{i + 1} · {s.id}</span>
                </div>
                <div className="lc-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lc-loop" aria-hidden="true">
            <span className="ln vr" />
            <span className="ln h" />
            <span className="ln vl" />
            <span className="head" />
            <span className="track"><i className="lc-dot" /><i className="lc-dot d2" /></span>
            <span className={'lc-pill' + (live === STEPS.length ? ' live' : '')}>
              <b>THE RESIN NEVER LEAVES</b>
              <span>only the protein layer is renewed, cycle after cycle</span>
            </span>
          </div>
        </div>
      </figure>
    </div>
  )
}
