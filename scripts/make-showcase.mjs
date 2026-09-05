/**
 * Generate Listen / Model / Ship showcase images (4:3)
 * Aesthetic: pitch black, dense white particle nebula, thin #C45B6A curves + nodes
 */
import { createCanvas } from 'canvas'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'public', 'showcase')

const W = 1600
const H = 1200
const BG = '#000000'
const ACCENT = '#C45B6A'

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function drawNode(ctx, x, y, r = 6) {
  ctx.save()
  ctx.globalAlpha = 0.95
  ctx.strokeStyle = ACCENT
  ctx.fillStyle = ACCENT
  ctx.lineWidth = 1.75
  ctx.beginPath()
  ctx.arc(x, y, r + 3.5, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y, r * 0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function particleCloud(ctx, opts) {
  const {
    seed,
    cx,
    cy,
    rx,
    ry,
    count,
    densityBias = 1.15,
    angle = -0.45,
    sizeScale = 1,
  } = opts
  const rand = mulberry32(seed)
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)

  for (let i = 0; i < count; i++) {
    const u = rand()
    const v = rand()
    const r = Math.pow(u, densityBias)
    const theta = v * Math.PI * 2
    let lx = Math.cos(theta) * r * rx
    let ly = Math.sin(theta) * r * ry
    // mild swirl / filament noise for nebula texture
    const swirl = (rand() - 0.5) * 0.22 * r
    const filament = Math.sin(theta * 3 + r * 8) * 0.04 * r
    const x0 = lx * cos - ly * sin + cx + (swirl + filament) * rx * 0.12
    const y0 = lx * sin + ly * cos + cy + filament * ry * 0.08

    const fall = 1 - r
    const size = (0.28 + rand() * (0.95 + fall * 1.55)) * sizeScale
    const alpha = (0.18 + fall * 0.82) * (0.5 + rand() * 0.5)

    ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x0, y0, size, 0, Math.PI * 2)
    ctx.fill()
  }
}

function curveThrough(ctx, points, width = 1.75) {
  if (points.length < 2) return
  ctx.save()
  ctx.globalAlpha = 0.92
  ctx.strokeStyle = ACCENT
  ctx.lineWidth = width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length - 1; i++) {
    const xc = (points[i][0] + points[i + 1][0]) / 2
    const yc = (points[i][1] + points[i + 1][1]) / 2
    ctx.quadraticCurveTo(points[i][0], points[i][1], xc, yc)
  }
  const last = points[points.length - 1]
  const prev = points[points.length - 2]
  ctx.quadraticCurveTo(prev[0], prev[1], last[0], last[1])
  ctx.stroke()
  ctx.restore()
}

function makeListen() {
  // Signal metaphor: dense horizontal band + tuning curve + node
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)

  particleCloud(ctx, {
    seed: 42,
    cx: W * 0.5,
    cy: H * 0.52,
    rx: W * 0.44,
    ry: H * 0.2,
    count: 62000,
    densityBias: 1.0,
    angle: 0.1,
    sizeScale: 0.92,
  })
  particleCloud(ctx, {
    seed: 99,
    cx: W * 0.36,
    cy: H * 0.5,
    rx: W * 0.3,
    ry: H * 0.14,
    count: 28000,
    densityBias: 1.25,
    angle: -0.18,
    sizeScale: 0.88,
  })
  particleCloud(ctx, {
    seed: 311,
    cx: W * 0.62,
    cy: H * 0.5,
    rx: W * 0.22,
    ry: H * 0.1,
    count: 18000,
    densityBias: 1.35,
    angle: 0.25,
    sizeScale: 0.85,
  })

  const pts = []
  for (let i = 0; i <= 28; i++) {
    const t = i / 28
    const x = W * 0.1 + t * W * 0.8
    const y =
      H * 0.55 +
      Math.sin(t * Math.PI * 1.55) * H * 0.075 +
      Math.sin(t * Math.PI * 4.2) * H * 0.014
    pts.push([x, y])
  }
  curveThrough(ctx, pts, 1.85)
  drawNode(ctx, W * 0.58, H * 0.505, 5.5)

  return canvas
}

function makeModel() {
  // Structure-from-dust: diagonal nebula + emerging graph of nodes
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)

  particleCloud(ctx, {
    seed: 7,
    cx: W * 0.4,
    cy: H * 0.56,
    rx: W * 0.4,
    ry: H * 0.34,
    count: 72000,
    densityBias: 1.05,
    angle: -0.55,
    sizeScale: 0.9,
  })
  particleCloud(ctx, {
    seed: 401,
    cx: W * 0.52,
    cy: H * 0.42,
    rx: W * 0.22,
    ry: H * 0.18,
    count: 22000,
    densityBias: 1.3,
    angle: -0.4,
    sizeScale: 0.85,
  })

  const nodes = [
    [W * 0.48, H * 0.38],
    [W * 0.62, H * 0.32],
    [W * 0.72, H * 0.42],
    [W * 0.58, H * 0.52],
    [W * 0.68, H * 0.58],
    [W * 0.52, H * 0.62],
  ]
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 4],
    [2, 4],
    [3, 5],
    [4, 5],
    [1, 3],
  ]
  ctx.save()
  ctx.globalAlpha = 0.9
  ctx.strokeStyle = ACCENT
  ctx.lineWidth = 1.65
  ctx.lineCap = 'round'
  for (const [a, b] of edges) {
    ctx.beginPath()
    ctx.moveTo(nodes[a][0], nodes[a][1])
    ctx.lineTo(nodes[b][0], nodes[b][1])
    ctx.stroke()
  }
  ctx.restore()
  for (const [x, y] of nodes) drawNode(ctx, x, y, 5)

  curveThrough(
    ctx,
    [
      [W * 0.26, H * 0.7],
      [W * 0.4, H * 0.48],
      [W * 0.55, H * 0.34],
      [W * 0.78, H * 0.26],
    ],
    1.6,
  )

  return canvas
}

function makeShip() {
  // Network / constellation: dense core + spoke + ring network
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)

  particleCloud(ctx, {
    seed: 21,
    cx: W * 0.52,
    cy: H * 0.48,
    rx: W * 0.3,
    ry: H * 0.28,
    count: 80000,
    densityBias: 0.92,
    angle: -0.35,
    sizeScale: 0.88,
  })
  particleCloud(ctx, {
    seed: 88,
    cx: W * 0.52,
    cy: H * 0.48,
    rx: W * 0.42,
    ry: H * 0.38,
    count: 32000,
    densityBias: 1.55,
    angle: 0.2,
    sizeScale: 0.82,
  })
  particleCloud(ctx, {
    seed: 512,
    cx: W * 0.52,
    cy: H * 0.48,
    rx: W * 0.14,
    ry: H * 0.12,
    count: 16000,
    densityBias: 1.1,
    angle: 0.05,
    sizeScale: 0.95,
  })

  const hub = [W * 0.52, H * 0.48]
  const outer = [
    [W * 0.28, H * 0.32],
    [W * 0.72, H * 0.28],
    [W * 0.78, H * 0.55],
    [W * 0.62, H * 0.72],
    [W * 0.35, H * 0.68],
    [W * 0.22, H * 0.5],
  ]
  ctx.save()
  ctx.strokeStyle = ACCENT
  ctx.lineWidth = 1.7
  ctx.lineCap = 'round'
  ctx.globalAlpha = 0.92
  for (const p of outer) {
    ctx.beginPath()
    ctx.moveTo(hub[0], hub[1])
    const mx = (hub[0] + p[0]) / 2 + (p[1] - hub[1]) * 0.08
    const my = (hub[1] + p[1]) / 2 - (p[0] - hub[0]) * 0.08
    ctx.quadraticCurveTo(mx, my, p[0], p[1])
    ctx.stroke()
  }
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i]
    const b = outer[(i + 1) % outer.length]
    ctx.beginPath()
    ctx.moveTo(a[0], a[1])
    ctx.lineTo(b[0], b[1])
    ctx.globalAlpha = 0.62
    ctx.stroke()
    ctx.globalAlpha = 0.92
  }
  ctx.restore()

  drawNode(ctx, hub[0], hub[1], 6.5)
  for (const [x, y] of outer) drawNode(ctx, x, y, 4.5)

  return canvas
}

const jobs = [
  { name: 'listen.png', make: makeListen },
  { name: 'model.png', make: makeModel },
  { name: 'ship.png', make: makeShip },
]

for (const job of jobs) {
  const canvas = job.make()
  const out = path.join(outDir, job.name)
  fs.writeFileSync(out, canvas.toBuffer('image/png'))
  console.log('Wrote', out, `(${fs.statSync(out).size} bytes)`)
}
