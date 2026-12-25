import Footer from '@/components/Footer'
import Header from '@/components/Header'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Suspense } from 'react'
import { Metrika } from '@/components/Metrika'

const rubik = localFont({ src: '../fonts/rubik.ttf', weight: '400', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://questkaliningrad.ru'),
  title: 'Клуб квестов Калининград',
  description: 'Квесты в Калининграде. Выберите хоррор квест с актёрами, узнайте цены и возрастные ограничения.',
  openGraph: {
    title: 'Клуб квестов Калининград',
    description: 'Хоррор квесты в Калининграде. Описания, фотографии и цены.',
    url: '/',
    images: ['/main.jpg'],
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className={rubik.className}>
        <main className="bg-neutral-800 w-full">
          <Header />
          {children}
          <Footer />
        </main>
        <Suspense>
          <Metrika />
        </Suspense>
      </body>
    </html>
  )
}
