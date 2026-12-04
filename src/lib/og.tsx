import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'

export const ogSize = { width: 1200, height: 630 }

/**
 * Gambar Open Graph 1200 × 630 (PRD 10): foto hitam putih, lapisan gelap, label mono dan judul Inter Tight.
 * Dibangkitkan saat build, tidak perlu file statis.
 */
export async function renderOg({ label, title, image }: { label: string; title: string; image: string }) {
  const root = process.cwd()
  const [photo, sans, mono] = await Promise.all([
    sharp(path.join(root, 'public', image)).resize(1200, 630, { fit: 'cover' }).grayscale().jpeg({ quality: 80 }).toBuffer(),
    readFile(path.join(root, 'src/fonts/og/InterTight-400.woff')),
    readFile(path.join(root, 'src/fonts/og/JetBrainsMono-400.woff')),
  ])
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0A0A0A' }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', inset: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,.35) 0%, rgba(10,10,10,.15) 40%, rgba(10,10,10,.85) 100%)' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', width: '100%', color: '#FFFFFF' }}>
          <div style={{ display: 'flex', fontFamily: 'Inter Tight', fontSize: 40, letterSpacing: -1.5 }}>Graha</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 22, color: '#D0D1D4' }}>{label}</div>
            <div style={{ display: 'flex', fontFamily: 'Inter Tight', fontSize: 92, lineHeight: 0.95, letterSpacing: -4.5, marginTop: 20, maxWidth: 1000 }}>{title}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Inter Tight', data: sans, weight: 400, style: 'normal' },
        { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
      ],
    },
  )
}
