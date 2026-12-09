import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three/webgpu'
import {
  abs, color, float, mix, mx_fractal_noise_float, mx_worley_noise_float, normalLocal, normalView,
  positionLocal, positionViewDirection, pow, uniform,
} from 'three/tsl'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei/core/PerformanceMonitor.js'

/*
  The recovery cycle as one object you can watch.

  A single amber resin bead stays in the middle the whole time. Teal protein
  strands (GST-MT2A) stand on its surface; copper ions arrive, bind at the strand
  tips and glow (Cu(I)-thiolate luminescence), leave together with the strands
  in the eluate, and then a fresh layer of strands grows back on the SAME bead.

  progress.current runs 0..4 and is written by the scroll timeline:
    0-1 LOAD   1-2 CAPTURE   2-3 RECOVER   3-4 RELOAD

  Renderer: three.js WebGPURenderer. Where WebGPU is not available it runs on
  its WebGL 2 backend automatically. Every material is a node material written
  in TSL, so the same shader code runs on both backends.
  This is an illustration of the process, not a molecular model.
*/

extend(THREE)

const smooth = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

function fibonacciSphere(n) {
  const pts = []
  const g = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = g * i
    pts.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r))
  }
  return pts
}

/* ------------------------------------------------------------------ materials */

function useMaterials(glow) {
  return useMemo(() => {
    // resin bead: porous agarose look from Worley cells, slight displacement
    const p = positionLocal.mul(3.4)
    const cells = mx_worley_noise_float(p)
    const grain = mx_fractal_noise_float(positionLocal.mul(9.0), 3, 2.0, 0.5, 1.0)
    const pores = cells.smoothstep(0.05, 0.55)
    const bead = new THREE.MeshStandardNodeMaterial()
    bead.positionNode = positionLocal.add(normalLocal.mul(pores.mul(0.035).add(grain.mul(0.008))))
    bead.colorNode = mix(color('#3A1F0E'), color('#C27A3C'), pores.mul(0.75).add(grain.mul(0.15)))
    bead.roughnessNode = mix(float(0.75), float(0.35), pores)
    bead.metalnessNode = float(0.05)
    const fres = pow(float(1).sub(abs(normalView.dot(positionViewDirection))), 2.6)
    bead.emissiveNode = color('#F6B068').mul(fres.mul(0.55).add(glow.mul(0.6).mul(fres.add(0.2))))

    // protein strands
    const strand = new THREE.MeshStandardNodeMaterial()
    strand.colorNode = color('#2A9A8E')
    strand.roughnessNode = float(0.4)
    strand.emissiveNode = color('#1C6B64').mul(0.45)

    // copper ions: hot core + soft additive halo
    const ion = new THREE.MeshBasicNodeMaterial()
    ion.colorNode = color('#FFD3A1')
    const halo = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    const facing = abs(normalView.dot(positionViewDirection))
    halo.colorNode = color('#E8823C')
    halo.opacityNode = pow(facing, 2.2).mul(0.55)

    return { bead, strand, ion, halo }
  }, [glow])
}

/* ---------------------------------------------------------------------- scene */

function Cycle({ progress, paused, quality }) {
  const glow = useMemo(() => uniform(0), [])
  const mats = useMaterials(glow)
  const nStrands = quality === 'low' ? 170 : 340
  const nIons = quality === 'low' ? 34 : 64

  const anchors = useMemo(() => fibonacciSphere(nStrands), [nStrands])
  const ionAnchors = useMemo(() => {
    const step = Math.floor(nStrands / nIons)
    return Array.from({ length: nIons }, (_, i) => anchors[(i * step + 3) % nStrands])
  }, [anchors, nIons, nStrands])
  const seeds = useMemo(() => Array.from({ length: Math.max(nStrands, nIons) }, (_, i) => ((Math.sin(i * 91.7) * 43758.5) % 1 + 1) % 1), [nStrands, nIons])

  const tilts = useMemo(() => anchors.map((_, i) => new THREE.Vector3(
    Math.sin(i * 12.9898) * 0.35, Math.sin(i * 78.233) * 0.35, Math.sin(i * 39.425) * 0.35)), [anchors])
  const group = useRef()
  const strands = useRef()
  const ions = useRef()
  const halos = useRef()
  const clock = useRef(0)
  const { viewport, size } = useThree()

  const tmp = useMemo(() => ({
    m: new THREE.Matrix4(), q: new THREE.Quaternion(), s: new THREE.Vector3(), p: new THREE.Vector3(),
    up: new THREE.Vector3(0, 1, 0), v: new THREE.Vector3(),
  }), [])

  useFrame((_, dt) => {
    if (!paused) clock.current += Math.min(dt, 0.05)
    const t = clock.current
    const P = progress.current
    const wide = size.width > 820

    if (group.current) {
      group.current.position.x = wide ? Math.min(viewport.width * 0.22, 1.75) : 0
      group.current.position.y = wide ? 0.05 : 0.2
      group.current.scale.setScalar(wide ? 0.8 : 0.62)
      group.current.rotation.y = t * 0.18 + P * 0.35
      group.current.rotation.x = Math.sin(t * 0.3) * 0.08
    }

    glow.value = smooth(1.3, 2.0, P) * (1 - smooth(2.2, 2.8, P)) + smooth(3.4, 4, P) * 0.6

    // strands: present -> leave with the eluate -> a new layer grows back
    const { m, q, s, p, up, v } = tmp
    for (let i = 0; i < nStrands; i++) {
      const n = anchors[i]
      const sd = seeds[i]
      const release = smooth(2.05, 2.85, P + sd * 0.15)
      const reload = smooth(3.05, 3.85, P + sd * 0.15)
      let scale, off
      if (reload > 0) { scale = reload; off = 0 }
      else { scale = 1 - smooth(0.55, 1, release); off = release }
      q.setFromUnitVectors(up, v.copy(n).add(tilts[i]).normalize())
      p.copy(n).multiplyScalar(1.03 + 0.06 * scale + off * 0.7)
      p.y -= off * off * 2.2
      const wob = paused ? 0 : Math.sin(t * 1.6 + sd * 12) * 0.03
      s.set(1, Math.max(scale, 0.0001) * (1 + wob), 1)
      m.compose(p, q, s)
      strands.current.setMatrixAt(i, m)
    }
    strands.current.instanceMatrix.needsUpdate = true

    // ions: fall in as a stream -> bind at strand tips -> leave downwards
    for (let i = 0; i < nIons; i++) {
      const a = ionAnchors[i]
      const sd = seeds[i]
      const capture = smooth(0.55, 1.75, P + sd * 0.35)
      const release = smooth(2.05, 2.85, P + sd * 0.15)
      // stream position (LOAD): a loose column falling past the bead
      const fall = ((t * 0.55 + sd * 6.4) % 6.4)
      const sx = (sd - 0.5) * 1.6 + Math.sin(t + sd * 20) * 0.08
      const sz = ((seeds[(i + 7) % seeds.length]) - 0.5) * 1.2
      v.set(sx, 3.4 - fall, sz)
      // bound position (CAPTURE): just above the strand tip
      p.copy(a).multiplyScalar(1.17)
      v.lerp(p, capture)
      // released (RECOVER): carried down with the eluate, collecting below
      v.x *= 1 - release * 0.55
      v.z *= 1 - release * 0.55
      v.y -= release * release * 3.1
      const gone = smooth(3.1, 3.8, P)
      const r = 0.026 * (1 + capture * 0.35) * (1 - gone)
      s.setScalar(Math.max(r, 0.0001))
      q.identity()
      m.compose(v, q, s)
      ions.current.setMatrixAt(i, m)
      s.setScalar(Math.max(r * (3.2 + 2.2 * glow.value), 0.0001))
      m.compose(v, q, s)
      halos.current.setMatrixAt(i, m)
    }
    ions.current.instanceMatrix.needsUpdate = true
    halos.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={group}>
      <mesh material={mats.bead}>
        <icosahedronGeometry args={[1, quality === 'low' ? 24 : 48]} />
      </mesh>
      <instancedMesh ref={strands} args={[undefined, undefined, nStrands]} material={mats.strand} frustumCulled={false}>
        <capsuleGeometry args={[0.009, 0.11, 2, 5]} />
      </instancedMesh>
      <instancedMesh ref={ions} args={[undefined, undefined, nIons]} material={mats.ion} frustumCulled={false}>
        <sphereGeometry args={[1, 12, 8]} />
      </instancedMesh>
      <instancedMesh ref={halos} args={[undefined, undefined, nIons]} material={mats.halo} frustumCulled={false}>
        <sphereGeometry args={[1, 16, 10]} />
      </instancedMesh>
    </group>
  )
}

export default function CycleScene3D({ progress, paused, active, quality = 'high', onBackend, onFail }) {
  const [dpr, setDpr] = useState(quality === 'low' ? 1 : Math.min(devicePixelRatio || 1, 1.75))
  return (
    <Canvas
      className="cycle-canvas"
      dpr={dpr}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 4.6], fov: 36 }}
      gl={async (props) => {
        try {
          // Use WebGPU only on a real GPU adapter. Software adapters (SwiftShader
          // and similar) report isFallbackAdapter; they get the WebGL 2 backend.
          let forceWebGL = !navigator.gpu
          if (!forceWebGL) {
            try {
              const adapter = await navigator.gpu.requestAdapter()
              forceWebGL = !adapter || adapter.isFallbackAdapter || (adapter.info && adapter.info.isFallbackAdapter)
            } catch (e) { forceWebGL = true }
          }
          const renderer = new THREE.WebGPURenderer({ ...props, antialias: quality !== 'low', alpha: true, forceWebGL })
          await renderer.init()
          const dev = renderer.backend && renderer.backend.device
          if (dev && dev.lost) dev.lost.then((info) => { if (info.reason !== 'destroyed') onFail && onFail(info) })
          onBackend && onBackend(renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL 2')
          return renderer
        } catch (e) {
          onFail && onFail(e)
          throw e
        }
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#FFE2C4" />
      <directionalLight position={[-4, -2, -3]} intensity={1.1} color="#2A9A8E" />
      <pointLight position={[0, -2.5, 1.5]} intensity={6} distance={6} color="#D98C4A" />
      <Cycle progress={progress} paused={paused} quality={quality} />
    </Canvas>
  )
}
