/**
 * Subtle transparent hero background particle PNG
 */
import { createCanvas } from 'canvas'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(__dirname, '..', 'public', 'hero', 'particles.png')

const W = 1920
const H = 1080

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const canvas = createCanvas(W, H)
const ctx = canvas.getContext('2d')
ctx.clearRect(0, 0, W, H)
const rand = mulberry32(2026)

function cloud(cx, cy, rx, ry, count, bias, angle, alphaScale) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  for (let i = 0; i < count; i++) {
    const u = rand()
    const v = rand()
    const r = Math.pow(u, bias)
    const theta = v * Math.PI * 2
    const lx = Math.cos(theta) * r * rx
    const ly = Math.sin(theta) * r * ry
    const x = lx * cos - ly * sin + cx
    const y = lx * sin + ly * cos + cy
    const fall = 1 - r
    const size = 0.35 + rand() * (0.7 + fall * 1.1)
    const alpha = (0.08 + fall * 0.35) * alphaScale * (0.5 + rand() * 0.5)
    ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }
}

cloud(W * 0.5, H * 0.42, W * 0.48, H * 0.22, 9000, 1.35, -0.35, 1)
cloud(W * 0.62, H * 0.35, W * 0.28, H * 0.16, 4500, 1.5, 0.2, 0.85)
cloud(W * 0.35, H * 0.55, W * 0.3, H * 0.18, 3500, 1.6, -0.5, 0.7)

ctx.save()
ctx.globalAlpha = 0.35
ctx.strokeStyle = '#C45B6A'
ctx.lineWidth = 1.25
ctx.lineCap = 'round'
ctx.beginPath()
ctx.moveTo(W * 0.22, H * 0.58)
ctx.quadraticCurveTo(W * 0.42, H * 0.28, W * 0.58, H * 0.4)
ctx.quadraticCurveTo(W * 0.72, H * 0.5, W * 0.82, H * 0.32)
ctx.stroke()
ctx.beginPath()
ctx.arc(W * 0.58, H * 0.4, 4.5, 0, Math.PI * 2)
ctx.stroke()
ctx.globalAlpha = 0.45
ctx.fillStyle = '#C45B6A'
ctx.beginPath()
ctx.arc(W * 0.58, H * 0.4, 1.6, 0, Math.PI * 2)
ctx.fill()
ctx.restore()

fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, canvas.toBuffer('image/png'))
console.log('Wrote', out, fs.statSync(out).size)
