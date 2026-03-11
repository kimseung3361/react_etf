import type { EtfDetailItem } from '@/types/etf'
import { useEtfFormat } from '@/hooks/useEtfFormat'

interface Props {
  etf: EtfDetailItem
  totalCount: number
}

export default function BestPickCard({ etf, totalCount }: Props) {
  const { pct, formatAum } = useEtfFormat()

  return (
    <div className="rounded-xl border-2 border-blue-200 bg-blue-50 p-5 dark:border-blue-900 dark:bg-blue-950/40">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white">🏆 최저 비용</span>
        <span className="text-xs text-blue-500 dark:text-blue-400">{totalCount}개 ETF 중 1위</span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xl font-bold text-blue-700 dark:text-blue-300">{etf.name}</div>
          <div className="text-sm text-blue-500 dark:text-blue-400">{etf.provider}</div>
          <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            총보수 <span className="font-bold text-blue-800 dark:text-blue-200">{pct(etf.fee)}</span>
            {etf.marketSum > 0 && (
              <> · 순자산 <span className="font-semibold">{formatAum(etf.marketSum)}</span></>
            )}
          </div>
        </div>
        <a
          href={`https://finance.naver.com/item/main.naver?code=${etf.itemcode}`}
          target="_blank"
          rel="noopener"
          className="shrink-0 rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 dark:border-blue-700 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
        >
          네이버 금융 →
        </a>
      </div>
    </div>
  )
}
