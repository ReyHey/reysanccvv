'use client'

import { useEffect, useRef } from 'react'

// Animated topographic contour lines, drawn on a canvas with marching squares
// over slowly evolving 3D Perlin noise. No dependencies.
// Respects prefers-reduced-motion (draws a single static frame).

const CELL = 10 // px per grid cell (CSS pixels)
const FREQ = 1 / 380 // noise frequency
const LEVEL_STEP = 0.065 // height between contour lines
const INDEX_EVERY = 5 // every Nth line is slightly brighter, like on a real map
const MORPH_SPEED = 0.014 // noise z-units per second
const DRIFT_SPEED = 3 // px per second sideways drift
const FRAME_MS = 50 // ~20 fps is plenty for slow motion

const LINE_COLOR = 'rgba(190, 200, 235, 0.07)'
const INDEX_COLOR = 'rgba(190, 200, 235, 0.16)'

// --- Perlin noise (improved, 3D) ---------------------------------------------
const perm = (() => {
  const p = Array.from({ length: 256 }, (_, i) => i)
  let seed = 1337
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647
    const j = seed % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  return Uint8Array.from([...p, ...p])
})()

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
const lerp = (a: number, b: number, t: number) => a + t * (b - a)
function grad(h: number, x: number, y: number, z: number) {
  h &= 15
  const u = h < 8 ? x : y
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z
  return (h & 1 ? -u : u) + (h & 2 ? -v : v)
}
function noise(x: number, y: number, z: number) {
  const X = Math.floor(x) & 255
  const Y = Math.floor(y) & 255
  const Z = Math.floor(z) & 255
  x -= Math.floor(x)
  y -= Math.floor(y)
  z -= Math.floor(z)
  const u = fade(x), v = fade(y), w = fade(z)
  const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z
  const B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z
  return lerp(
    lerp(
      lerp(grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z), u),
      lerp(grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z), u),
      v
    ),
    lerp(
      lerp(grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1), u),
      lerp(grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1), u),
      v
    ),
    w
  )
}

// --- Marching squares --------------------------------------------------------
// Edges: 0 top, 1 right, 2 bottom, 3 left. Corner bits: tl=8, tr=4, br=2, bl=1.
const SEGMENTS: number[][] = [
  [], [3, 2], [2, 1], [3, 1], [0, 1], [3, 0, 2, 1], [0, 2], [3, 0],
  [3, 0], [0, 2], [0, 1, 3, 2], [0, 1], [3, 1], [2, 1], [3, 2], [],
]

export default function TopoBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let cols = 0, rows = 0, width = 0, height = 0
    let field = new Float32Array(0)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / CELL) + 1
      rows = Math.ceil(height / CELL) + 1
      field = new Float32Array((cols + 1) * (rows + 1))
    }

    const draw = (seconds: number) => {
      const z = seconds * MORPH_SPEED
      const drift = seconds * DRIFT_SPEED
      const stride = cols + 1

      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = (i * CELL + drift) * FREQ
          const y = j * CELL * FREQ
          field[j * stride + i] = noise(x, y, z) + 0.35 * noise(x * 2.3, y * 2.3, z * 1.5 + 10)
        }
      }

      const lines = new Path2D()
      const indexLines = new Path2D()

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const a = field[j * stride + i]
          const b = field[j * stride + i + 1]
          const c = field[(j + 1) * stride + i + 1]
          const d = field[(j + 1) * stride + i]
          const lo = Math.min(a, b, c, d)
          const hi = Math.max(a, b, c, d)
          const x0 = i * CELL
          const y0 = j * CELL

          for (let k = Math.ceil(lo / LEVEL_STEP); k * LEVEL_STEP <= hi; k++) {
            const L = k * LEVEL_STEP
            const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0)
            const segs = SEGMENTS[idx]
            if (!segs.length) continue
            const path = k % INDEX_EVERY === 0 ? indexLines : lines

            for (let s = 0; s < segs.length; s += 2) {
              for (let e = 0; e < 2; e++) {
                const edge = segs[s + e]
                let px: number, py: number
                if (edge === 0) { px = x0 + (CELL * (L - a)) / (b - a); py = y0 }
                else if (edge === 1) { px = x0 + CELL; py = y0 + (CELL * (L - b)) / (c - b) }
                else if (edge === 2) { px = x0 + (CELL * (L - d)) / (c - d); py = y0 + CELL }
                else { px = x0; py = y0 + (CELL * (L - a)) / (d - a) }
                if (e === 0) path.moveTo(px, py)
                else path.lineTo(px, py)
              }
            }
          }
        }
      }

      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      ctx.strokeStyle = LINE_COLOR
      ctx.stroke(lines)
      ctx.strokeStyle = INDEX_COLOR
      ctx.stroke(indexLines)
    }

    resize()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let raf = 0
    let last = -Infinity

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < FRAME_MS) return
      last = now
      draw((now - start) / 1000)
    }

    const onResize = () => {
      resize()
      draw((performance.now() - start) / 1000)
    }

    if (reducedMotion) draw(0)
    else raf = requestAnimationFrame(loop)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        background: '#000',
      }}
    />
  )
}
