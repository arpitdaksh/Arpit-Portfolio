import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ClientProviders from '@/components/providers/ClientProviders'

export const metadata: Metadata = {
  title: 'Arpit Daksh | Full Stack Developer with GenAI',
  description: 'Portfolio of Arpit Daksh, Full Stack Developer with GenAI expertise based in Panipat, India. Exploring Generative AI, Machine Learning, and Web Technologies.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-background font-sans">
        <ClientProviders>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  )
}
