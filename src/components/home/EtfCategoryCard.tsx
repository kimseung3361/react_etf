import Link from 'next/link'
import { useMemo } from 'react'
import type { EtfCategory } from '@/types/etf'
import { useEtfFormat } from '@/hooks/useEtfFormat'
import FeeBar from './FeeBar'

interface Props {
  category: EtfCategory
}

export default function EtfCategoryCard({ category }: Props) {
  const { pct } = useEtfFormat()

  const maxFee = useMemo(() => {
    const all = [category.top, ...category.others]
    return Math.max(...all.map((i) => i.fee))
  }, [category])

  return (
    <article className="rounded-xl border bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
      <div className="text-sm text-gray-500 dark:text-gray-400">{category.label}</div>

      <div className="mt-1">
        <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{category.top.name}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{category.top.provider}</div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="text-sm">
          실부담비용: <span className="font-semibold">{pct(category.top.fee)}</span>
        </div>
        <FeeBar value={category.top.fee} max={maxFee} />

        <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">다른 ETF의 실부담비용</div>

        {category.others.map((e) => (
          <div key={e.name} className="mt-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-gray-800 dark:text-gray-200">{e.name}</span>
              <span className="tabular-nums text-gray-500 dark:text-gray-400">{pct(e.fee)}</span>
            </div>
            <FeeBar value={e.fee} max={maxFee} subtle />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <Link
          href={`/category/${category.code}`}
          className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          자세히 비교하기 →
        </Link>
      </div>
    </article>
  )
}
