/**
 * Generate public/og.png (1200×630) for Open Graph / Twitter cards.
 * Warm canvas, compass mark, hero headline + support, brand lockup.
 *
 * Usage: node scripts/make-og.mjs
 */
import { createCanvas, loadImage, registerFont } from 'canvas'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const out = path.join(root, 'public/og.png')
const markPath = path.join(root, 'public/brand/etd-mark-icon.png')

const W = 1200
const H = 630
const PAD_X = 96
const CANVAS = '#FDFCFC'
const HEADLINE = '#000000'
const BODY = '#3F3F3F'
const MUTED = '#6B6B6B'

const headline = 'Bringing operations to life'
const support = 'We design and build the operational software companies run on.'
const brand = 'East Town Digital'
const location = 'Operational software studio · Jakarta'

const FONT_CANDIDATES = [
  {
    family: 'OGSans',
    regular: [
      '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
      '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    ],
    bold: [
      '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
      '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    ],
  },
]

let fontFamily = 'sans-serif'
for (const candidate of FONT_CANDIDATES) {
  const regular = candidate.regular.find((p) => fs.existsSync(p))
  const bold = candidate.bold.find((p) => fs.existsSync(p))
  if (regular) {
    try {
      registerFont(regular, { family: candidate.family, weight: 'normal' })
      if (bold) registerFont(bold, { family: candidate.family, weight: 'bold' })
      fontFamily = candidate.family
      console.log('registered font', fontFamily, regular)
      break
    } catch (err) {
      console.warn('font register failed', err.message)
    }
  }
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width <= maxWidth) {
      line = next
    } else {
      if (line) lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines
}

const canvas = createCanvas(W, H)
const ctx = canvas.getContext('2d')

ctx.fillStyle = CANVAS
ctx.fillRect(0, 0, W, H)

// Soft top rule for polish
ctx.fillStyle = 'rgba(0,0,0,0.06)'
ctx.fillRect(0, 0, W, 1)

if (!fs.existsSync(markPath)) {
  throw new Error(`Missing mark: ${markPath}`)
}

const mark = await loadImage(markPath)
const markSize = 168
const markX = PAD_X
const markY = 88
ctx.drawImage(mark, markX, markY, markSize, markSize)

const textX = PAD_X
const textMax = W - PAD_X * 2
let y = markY + markSize + 56

ctx.fillStyle = HEADLINE
ctx.font = `300 64px ${fontFamily}`
ctx.textBaseline = 'top'
const headlineLines = wrapText(ctx, headline, textMax)
const headlineLineHeight = 72
for (const line of headlineLines) {
  ctx.fillText(line, textX, y)
  y += headlineLineHeight
}

y += 18
ctx.fillStyle = BODY
ctx.font = `400 28px ${fontFamily}`
const supportLines = wrapText(ctx, support, textMax)
const supportLineHeight = 38
for (const line of supportLines) {
  ctx.fillText(line, textX, y)
  y += supportLineHeight
}

// Brand footer
ctx.fillStyle = MUTED
ctx.font = `400 20px ${fontFamily}`
ctx.fillText(brand, textX, H - 88)
ctx.font = `400 16px ${fontFamily}`
ctx.fillText(location, textX, H - 56)

const buf = canvas.toBuffer('image/png')
fs.writeFileSync(out, buf)
console.log('wrote', out, buf.length, `${W}x${H}`)
