import { useEffect, useRef, useState } from 'react'
import { useMotion } from './lib/motion.jsx'

/*
  Fixed full-page background: one GLSL fragment shader on a raw WebGL context
  (no three.js, so it paints before the 3D bundle is even requested).

  The field is a domain-warped fbm read as a contour map — thin iso-lines of
  "rinse water" flowing over a dark ground, copper where the field is high and
  patina where it pools. uScene shifts the palette as the visitor moves down
  the page (copper -> deeper patina in the cycle -> ink for the evidence).

  Falls back to a static, darkened render (assets/images/web/hero-copper-water-*)
  on low-power devices, without WebGL, or if the first second runs under ~25 fps.
*/

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScene;
uniform float uScroll;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y);
}
float fbm(vec2 p){
  float v=0., a=.5;
  mat2 r=mat2(.8,-.6,.6,.8);
  for(int i=0;i<5;i++){ v+=a*noise(p); p=r*p*2.02+.13; a*=.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - .5*uRes) / min(uRes.x,uRes.y);
  float t = uTime*.045;

  // the visitor's pointer pushes the flow a little
  vec2 m = (uMouse - .5) * vec2(uRes.x/uRes.y, 1.);
  float md = exp(-3.2*length(p - m));
  p += (p - m) * md * .18;

  p.y += uScroll*.35;

  // two-step domain warp
  vec2 q = vec2(fbm(p*1.35 + vec2(0., t)), fbm(p*1.35 + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p*1.7 + 3.4*q + vec2(1.7, 9.2) + t*.6), fbm(p*1.7 + 3.4*q + vec2(8.3, 2.8) - t*.5));
  float f = fbm(p*1.2 + 3.0*r);

  // contour lines of the field: thin, anti-aliased
  float bands = f*15.;
  float w = fwidthApprox(bands);
  float line = 1. - smoothstep(0., w*1.6, abs(fract(bands)-.5)-.5+w*1.6);

  vec3 ink    = vec3(.043,.035,.031);
  vec3 copper = vec3(.69,.416,.196);
  vec3 bright = vec3(.965,.69,.408);
  vec3 patina = vec3(.11,.42,.392);
  vec3 deep   = vec3(.035,.105,.11);

  // palette per scene: 0 copper hero, 1 patina cycle, 2 ink evidence
  float s1 = smoothstep(0.,1.,clamp(uScene,0.,1.));
  float s2 = smoothstep(1.,2.,clamp(uScene,1.,2.));
  vec3 hi  = mix(mix(copper, patina*1.25, s1), copper*.8, s2);
  vec3 lo  = mix(mix(deep*.7, deep, s1), ink, s2);

  vec3 col = mix(ink, lo, smoothstep(.25,.75,f));
  col = mix(col, hi*.55, smoothstep(.55,.95,f)*.85);
  col += line * mix(hi, bright, smoothstep(.6,.9,f)) * (.10 + .30*smoothstep(.45,.85,f));
  col += bright * pow(smoothstep(.72,1.,f), 3.) * .35;
  col += hi * md * .06;

  // vignette and a darker reading column so body text keeps contrast
  float vig = smoothstep(1.25,.25,length((uv-.5)*vec2(1.15,1.)));
  col *= .45 + .55*vig;
  col *= mix(1., .72, smoothstep(.45,.0,abs(uv.x-.42))*.5);

  gl_FragColor = vec4(col,1.);
}
`.replace('fwidthApprox(bands)', '(abs(dFdx(bands))+abs(dFdy(bands)))')

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
  return s
}

export default function ShaderBackground() {
  const { lowPower, paused, cinema } = useMotion()
  const canvasRef = useRef(null)
  const pausedRef = useRef(paused)
  const [fallback, setFallback] = useState(lowPower)
  pausedRef.current = paused

  useEffect(() => {
    if (fallback) return
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false })
    if (!gl) { setFallback(true); return }
    gl.getExtension('OES_standard_derivatives')
    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, '#extension GL_OES_standard_derivatives : enable\n' + FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    } catch (e) {
      console.warn('[shader] falling back to static image:', e.message)
      setFallback(true)
      return
    }
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = (n) => gl.getUniformLocation(prog, n)
    const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uScene = U('uScene'), uScroll = U('uScroll')

    // render at reduced resolution: the field is soft, the lines are AA'd
    const SCALE = 0.55
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(innerWidth * dpr * SCALE)
      canvas.height = Math.round(innerHeight * dpr * SCALE)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    addEventListener('resize', resize)

    const mouse = { x: 0.6, y: 0.55, tx: 0.6, ty: 0.55 }
    const onMove = (e) => { mouse.tx = e.clientX / innerWidth; mouse.ty = 1 - e.clientY / innerHeight }
    addEventListener('pointermove', onMove, { passive: true })

    let raf, last = performance.now(), time = 8, frames = 0, slow = 0, visible = true
    const onVis = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVis)

    const sceneValue = () => {
      // 0 at top, 1 across the cycle scene, 2 from evidence on
      const cyc = document.getElementById('model')
      const ev = document.getElementById('evidence')
      const y = scrollY + innerHeight * 0.5
      const top = (el) => (el ? el.getBoundingClientRect().top + scrollY : 1e9)
      const c0 = top(cyc), e0 = top(ev)
      if (y < c0) return Math.max(0, 1 - (c0 - y) / innerHeight)
      if (y < e0) return 1 + Math.max(0, 1 - (e0 - y) / innerHeight)
      return 2
    }

    const draw = (now) => {
      raf = requestAnimationFrame(draw)
      const dt = Math.min(now - last, 100)
      last = now
      if (!visible) return
      // first ~90 frames: if the device can't keep up, swap to the static image
      if (frames < 90) { frames++; if (dt > 40) slow++; if (frames === 90 && slow > 45) { setFallback(true); return } }
      if (!pausedRef.current) time += dt / 1000
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, time)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uScene, sceneValue())
      gl.uniform1f(uScroll, scrollY / Math.max(1, document.documentElement.scrollHeight))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      const lose = gl.getExtension('WEBGL_lose_context')
      lose && lose.loseContext()
    }
  }, [fallback])

  return (
    <div className={'bg-stage' + (fallback ? ' is-static' : '')} aria-hidden="true" data-cinema={cinema}>
      {fallback ? (
        <picture>
          <source media="(max-width: 820px)" srcSet="assets/images/web/hero-copper-water-800.webp" />
          <img src="assets/images/web/hero-copper-water-1600.webp" alt="" width="1600" height="900" fetchpriority="high" />
        </picture>
      ) : (
        <canvas ref={canvasRef} />
      )}
      <div className="bg-veil" />
    </div>
  )
}
