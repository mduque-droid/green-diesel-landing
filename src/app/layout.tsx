import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { siteContent, SITE_URL } from '@/lib/content'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

export const metadata: Metadata = {
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    locale: 'es_CO',
    type: 'website',
  },
  themeColor: '#60b22e',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-slate-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
