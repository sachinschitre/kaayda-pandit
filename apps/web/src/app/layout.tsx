import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'कायदा पंडित - Legal AI Assistant',
  description: 'Your intelligent legal assistant for Hindi and English legal queries',
  keywords: ['legal', 'AI', 'assistant', 'Hindi', 'English', 'law', 'कायदा पंडित'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
