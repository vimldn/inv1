import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'UK Invisalign Direct | Clear Aligners & Teeth Straightening',
    template: '%s | UK Invisalign Direct',
  },
  description: 'Get free quotes for Invisalign and clear aligners from certified providers across the UK. Compare prices from local dentists. 0% finance available.',
  keywords: ['Invisalign', 'clear aligners', 'invisible braces', 'teeth straightening', 'Invisalign cost UK', 'clear braces'],
  authors: [{ name: 'UK Invisalign Direct' }],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'UK Invisalign Direct',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-slate-50">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
