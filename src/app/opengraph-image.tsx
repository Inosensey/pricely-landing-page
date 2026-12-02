import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { TAGLINE } from '@/config'

export const alt = `Pricely: ${TAGLINE}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** The picture shown when the link is shared on Messenger, Facebook, etc. */
export default async function OpenGraphImage() {
  const icon = await readFile(path.join(process.cwd(), 'public', 'icon-512.png'))
  const iconSrc = `data:image/png;base64,${icon.toString('base64')}`

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 90px',
        background: '#0b1010',
        color: '#f1f5f4',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={iconSrc} width={220} height={220} alt="" style={{ borderRadius: 48 }} />
      <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 70 }}>
        <div style={{ fontSize: 96, fontWeight: 800 }}>Pricely</div>
        <div style={{ fontSize: 48, color: '#9baaa5', marginTop: 16, lineHeight: 1.25 }}>{TAGLINE}</div>
      </div>
    </div>,
    size,
  )
}
