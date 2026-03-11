import type { Metadata } from 'next'
import './globals.css'
import TopNav from '@/components/layout/TopNav'

export const metadata: Metadata = {
  title: 'TOP ETF',
  description: '한국 ETF 비용 비교 플랫폼',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
          <TopNav />
          <main className="w-full px-6 py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
