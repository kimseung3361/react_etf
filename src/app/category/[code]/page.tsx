'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { use } from 'react'
import type { CategoryDetail } from '@/types/etf'
import LoadingSkeleton from '@/components/category/LoadingSkeleton'
import ErrorState from '@/components/ui/ErrorState'
import BestPickCard from '@/components/category/BestPickCard'
import CostCalculator from '@/components/category/CostCalculator'
import CompoundChart from '@/components/category/CompoundChart'
import DirectCompare from '@/components/category/DirectCompare'
import EtfCompareTable from '@/components/category/EtfCompareTable'

export default function CategoryPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params)
  const [data, setData] = useState<CategoryDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = () => {
    setLoading(true)
    setError(null)
    fetch(`/api/etf-category/${code}`)
      .then((r) => {
        if (!r.ok) throw new Error('카테고리를 찾을 수 없습니다.')
        return r.json()
      })
      .then((d) => {
        setData(d)
        setLoading(false)
      })
      .catch((e) => {
        setError(e.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchData()
  }, [code])

  useEffect(() => {
    if (data) {
      document.title = `${data.label} ETF 비교 | TOP ETF`
    }
  }, [data])

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
      >
        ← 홈으로
      </Link>

      {loading && <LoadingSkeleton />}

      {error && !loading && (
        <ErrorState
          message="데이터를 불러오지 못했습니다."
          detail={error}
          onRetry={fetchData}
        />
      )}

      {data && !loading && (
        <>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{data.label}</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{data.description}</p>
          </div>

          {data.etfs[0] && (
            <BestPickCard etf={data.etfs[0]} totalCount={data.etfs.length} />
          )}

          <CostCalculator etfs={data.etfs} />
          <CompoundChart etfs={data.etfs} />
          <DirectCompare etfs={data.etfs} />
          <EtfCompareTable etfs={data.etfs} />

          <p className="text-xs text-gray-400 dark:text-gray-600">
            * 총보수는 네이버 금융 기준이며 운용보수만 포함됩니다. 실부담비용(기타비용+매매수수료 포함)과 다를 수 있습니다.
            순자산·수익률은 네이버 금융 실시간 데이터 기준입니다.
          </p>
        </>
      )}
    </div>
  )
}
