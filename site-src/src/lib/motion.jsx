import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'

/*
  Two independent switches, both visible in the header:

  mode   'cinema' | 'read'
         cinema = scene-by-scene scroll storytelling (pins, horizontal tracks,
         smooth scroll). read = the same content as one plain document: no pins,
         no smooth scroll, nothing waits for the scroll position.
         Everyone starts in cinema mode. Visitors with prefers-reduced-motion get a
         calmer cinema (native scrolling, no flying entrances) and a notice that
         offers read mode in one tap.

  paused true stops every ambient / autoplay animation (shader flow, 3D idle
         motion, grain, marquees, the cycle autoplay). Scroll-linked changes
         still follow the visitor's own scrolling, because the visitor drives them.
*/

const MotionCtx = createContext(null)

function detectLowPower() {
  if (typeof window === 'undefined') return false
  const nav = navigator
  const coarse = matchMedia('(pointer: coarse)').matches
  const narrow = innerWidth < 820
  const cores = nav.hardwareConcurrency || 8
  const mem = nav.deviceMemory || 8
  const save = nav.connection && nav.connection.saveData
  return Boolean(save || cores <= 4 || mem <= 4 || (coarse && narrow))
}

export function MotionProvider({ children }) {
  const reduce = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const [mode, setModeState] = useState(() => document.documentElement.dataset.mode || 'cinema')
  const [paused, setPaused] = useState(() => (document.documentElement.dataset.mode || 'cinema') === 'read')
  const lowPower = useMemo(detectLowPower, [])

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    document.documentElement.classList.toggle('paused', paused)
  }, [mode, paused])

  const setMode = (next) => {
    const apply = () => {
      try { localStorage.setItem('cu-mode-v2', next) } catch (e) { /* private mode */ }
      setModeState(next)
      setPaused(next === 'read')
    }
    // Page-level scene change: View Transitions API where available.
    if (document.startViewTransition) document.startViewTransition(() => flushSync(apply))
    else apply()
  }

  const value = { mode, cinema: mode === 'cinema', paused, setPaused, setMode, lowPower, reduce }
  return <MotionCtx.Provider value={value}>{children}</MotionCtx.Provider>
}

export const useMotion = () => useContext(MotionCtx)
