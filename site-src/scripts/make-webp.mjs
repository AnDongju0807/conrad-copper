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
