// Membuat src/app/icon.png (512) dan apple-icon.png (180): logo All Fill Dev #0A0A0A di latar putih.
import sharp from 'sharp'

const logo = 'public/brand/allfilldev-logo.png'

async function make(size, out) {
  const inner = Math.round(size * 0.72)
  const { data, info } = await sharp(logo)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 0x0a
    data[i + 1] = 0x0a
    data[i + 2] = 0x0a
  }
  const mark = await sharp(data, { raw: info }).png().toBuffer()
  await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: mark, gravity: 'center' }])
    .png()
    .toFile(out)
  console.log('ok', out)
}

await make(512, 'src/app/icon.png')
await make(180, 'src/app/apple-icon.png')
