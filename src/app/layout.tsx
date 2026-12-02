import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/600.css'
import './globals.css'
import { DESCRIPTION, SITE_URL, TAGLINE } from '@/config'

const title = `Pricely: ${TAGLINE}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: DESCRIPTION,
  applicationName: 'Pricely',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Pricely',
    title,
    description: DESCRIPTION,
    url: '/',
  },
  twitter: { card: 'summary_large_image', title, description: DESCRIPTION },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1010',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
