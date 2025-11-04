import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '2026 SWE College Jobs | Internships & New Grad Positions',
  description: 'The most comprehensive list of 2026 Software Engineering internships and new graduate positions. Updated daily with FAANG+, Quant, and tech company opportunities.',
  keywords: ['software engineering', 'internships', 'new grad', 'tech jobs', '2026', 'FAANG', 'quant'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
