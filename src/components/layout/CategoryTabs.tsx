'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const tabs = [
  { code: '', label: '전체' },
  { code: 'SP500', label: 'S&P 500' },
  { code: 'NDX', label: '나스닥 100' },
  { code: 'DOWDIV', label: '미국배당다우존스' },
  { code: 'K200', label: '코스피200' },
  { code: 'USBOND30', label: '미국30년국채' },
  { code: 'USTECH10', label: '미국테크TOP10' },
  { code: 'CHINASEMI', label: '차이나항셍테크' },
  { code: 'INDIA50', label: '인도니프티50' },
]

export default function CategoryTabs({ className }: { className?: string }) {
  const searchParams = useSearchParams()
  const currentTab = searchParams.get('tab') ?? ''

  return (
    <nav className={`flex flex-wrap items-center gap-2 text-sm ${className ?? ''}`}>
      {tabs.map((c) => (
        <Link
          key={c.code}
          href={c.code ? `/?tab=${c.code}` : '/'}
          className={`rounded-full px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 ${
            currentTab === c.code
              ? 'bg-gray-100 font-medium text-gray-900 dark:bg-gray-800 dark:text-gray-100'
              : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  )
}
