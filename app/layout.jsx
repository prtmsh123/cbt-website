import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AI Software & DevOps Training Company | CognivaBharat Tech',
  description: 'CognivaBharat Tech is an AI-powered software & technology company offering DevOps, Full Stack, Data Science, and AI training with real-time internships.',
  keywords: 'AI software company, DevOps training with internship, Full stack development with AI, Data science with AI, MERN stack training, Cloud & DevOps services',
  authors: [{ name: 'CognivaBharat Tech' }],
  openGraph: {
    title: 'AI Software & DevOps Training Company | CognivaBharat Tech',
    description: 'CognivaBharat Tech is an AI-powered software & technology company offering DevOps, Full Stack, Data Science, and AI training with real-time internships.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Software & DevOps Training Company | CognivaBharat Tech',
    description: 'CognivaBharat Tech is an AI-powered software & technology company offering DevOps, Full Stack, Data Science, and AI training with real-time internships.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
