'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import type { EtfCategory } from '@/types/etf'
import EtfCategoryCard from './EtfCategoryCard'

export default function EtfCategoryGrid() {
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') ?? ''

  const [categories, setCategories] = useState<EtfCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = () => {
    setLoading(true)
    setError(null)
    fetch('/api/etf-categories')
      .then((r) => {
        if (!r.ok) throw new Error('서버 오류')
        return r.json()
      })
      .then((data) => {
        setCategories(data)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filtered = tab ? categories.filter((c) => c.code === tab) : categories

  if (loading) {
    return (
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-white p-5 shadow-md">
            <div className="mb-3 h-3 w-20 animate-pulse rounded bg-gray-200" />
            <div className="mb-1 h-5 w-48 animate-pulse rounded bg-gray-300" />
            <div className="mb-4 h-3 w-28 animate-pulse rounded bg-gray-200" />
            <div className="mb-2 h-2 w-full animate-pulse rounded bg-gray-200" />
            <div className="mt-4 space-y-3">
              {[0, 1].map((j) => (
                <div key={j} className="h-8 w-full animate-pulse rounded bg-gray-100" />
              ))}
            </div>
          </div>
        ))}
      </section>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-600">데이터를 불러오지 못했습니다.</p>
        <p className="mt-1 text-sm text-red-400">{error}</p>
        <button
          className="mt-4 rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
          onClick={fetchData}
        >
          다시 시도
        </button>
      </div>
    )
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {filtered.map((c) => (
        <EtfCategoryCard key={c.code} category={c} />
      ))}
    </section>
  )
}
