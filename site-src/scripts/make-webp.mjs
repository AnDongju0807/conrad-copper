// Writes the WebP copies the site loads (assets/images/web/) from the original
// PNG illustrations in assets/images/. Run with: npm run images
import sharp from 'sharp'
import { mkdirSync, readdirSync } from 'node:fs'
import { join, basename } from 'node:path'

const src = join(import.meta.dirname, '../../assets/images')
const out = join(src, 'web')
mkdirSync(out, { recursive: true })

for (const f of readdirSync(src).filter((n) => n.endsWith('.png'))) {
  const name = basename(f, '.png')
  const img = sharp(join(src, f))
  const { width } = await img.metadata()
  for (const w of [Math.min(1600, width), 800]) {
    await sharp(join(src, f)).resize({ width: w }).webp({ quality: 78, effort: 6 }).toFile(join(out, `${name}-${w}.webp`))
    console.log(`${name}-${w}.webp`)
  }
}

// Link-preview card (Open Graph / Twitter) and touch icons.
// No text is drawn into the image: the share card shows the title and
// description beside it, and the CI image has no fonts for SVG text.
await sharp(join(src, 'mt2a-resin-bead-render.png'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(out, 'og-image.jpg'))
console.log('og-image.jpg')

const mark = (size, pad) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">` +
  (pad ? `<rect width="32" height="32" fill="#0B0908"/>` : '') +
  `<circle cx="16" cy="16" r="${pad ? 10.5 : 13}" fill="none" stroke="#D98C4A" stroke-width="${pad ? 2.4 : 3}" stroke-dasharray="${pad ? '44 22' : '54 28'}" stroke-linecap="round"/>` +
  `<circle cx="16" cy="16" r="${pad ? 4.4 : 5.4}" fill="#2A9A8E"/></svg>`)
await sharp(mark(180, true)).png().toFile(join(out, 'apple-touch-icon.png'))
await sharp(mark(32, false)).png().toFile(join(out, 'favicon-32.png'))
console.log('apple-touch-icon.png, favicon-32.png')
