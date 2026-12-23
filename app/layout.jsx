import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/schibsted-grotesk/wght.css'
import '@fontsource-variable/geist-mono/wght.css'
import './globals.css'
import Providers from '../components/Providers'

const SITE_URL = 'https://vamshikrishna-portfolio-three.vercel.app'
const TITLE = 'Vamshi Krishna Balupari | AI Engineer: AI agents, full-stack apps, data platforms'
const DESCRIPTION =
  'AI engineer. Live AI agents and full-stack products with code on GitHub, plus 5+ years of experience and published research on LLM codebase agents.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: SITE_URL, title: TITLE, description: DESCRIPTION, siteName: 'Vamshi Krishna Balupari' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport = { themeColor: '#FAFAF6', width: 'device-width', initialScale: 1 }

// Marks the page as animated before first paint, so strokes don't flash. Without it everything is simply drawn.
const INK_INIT = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('ink-js')`

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: INK_INIT }} /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  )
}
