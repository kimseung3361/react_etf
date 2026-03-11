'use client'

import Link from 'next/link'
import { Suspense, useEffect, useState } from 'react'
import { useDarkMode } from '@/hooks/useDarkMode'
import CategoryTabs from './CategoryTabs'
import Button from '@/components/ui/Button'
import ExplainModal from '@/components/ui/ExplainModal'

export default function TopNav() {
  const { isDark, toggle, init } = useDarkMode()
  const [isExplainOpen, setIsExplainOpen] = useState(false)

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex w-full items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="text-lg">🏆</span>
            <span className="text-lg">TOP ETF</span>
          </Link>

          <Suspense>
            <CategoryTabs className="hidden md:flex" />
          </Suspense>

          <div className="flex items-center gap-2">
            <Button onClick={() => setIsExplainOpen(true)}>설명</Button>
            <Button onClick={toggle}>{isDark ? '☀️' : '🌙'}</Button>
          </div>
        </div>

        <div className="mx-auto w-full px-6 pb-3 md:hidden">
          <Suspense>
            <CategoryTabs />
          </Suspense>
        </div>
      </header>

      <ExplainModal open={isExplainOpen} onClose={() => setIsExplainOpen(false)} />
    </>
  )
}
