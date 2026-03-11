import { useMemo } from 'react'
import type { EtfDetailItem } from '@/types/etf'
import { useEtfFormat } from '@/hooks/useEtfFormat'

interface Props {
  etfs: EtfDetailItem[]
}

export default function EtfCompareTable({ etfs }: Props) {
  const { pct, formatAum, formatReturn, returnColor } = useEtfFormat()

  const maxFee = useMemo(() => Math.max(...etfs.map((e) => e.fee)) || 1, [etfs])
  const feeBarWidth = (fee: number) => Math.max(2, (fee / maxFee) * 100).toFixed(1) + '%'

  const medal = (i: number) => {
    if (i === 0) return <span className="text-base">🥇</span>
    if (i === 1) return <span className="text-base">🥈</span>
    if (i === 2) return <span className="text-base">🥉</span>
    return <span className="text-xs text-gray-400 dark:text-gray-500">{i + 1}</span>
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="border-b bg-gray-50 px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">전체 ETF 비교</span>
        <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{etfs.length}개 · 총보수 기준 정렬</span>
      </div>

      {/* 데스크탑 */}
      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50 text-xs text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
            <tr>
              <th className="px-5 py-3 text-left">순위</th>
              <th className="px-5 py-3 text-left">ETF 명</th>
              <th className="px-5 py-3 text-left">운용사</th>
              <th className="px-5 py-3 text-right">총보수</th>
              <th className="px-5 py-3 text-right">현재가</th>
              <th className="px-5 py-3 text-right">순자산</th>
              <th className="px-5 py-3 text-right">3개월 수익률</th>
              <th className="px-5 py-3 text-right">당일 등락</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-700">
            {etfs.map((etf, i) => (
              <tr
                key={etf.itemcode}
                className={i === 0 ? 'bg-blue-50/40 dark:bg-blue-950/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}
              >
                <td className="px-5 py-4">{medal(i)}</td>
                <td className="px-5 py-4">
                  <a
                    href={`https://finance.naver.com/item/main.naver?code=${etf.itemcode}`}
                    target="_blank"
                    rel="noopener"
                    className="font-medium text-gray-900 hover:text-blue-600 hover:underline dark:text-gray-100 dark:hover:text-blue-400"
                  >
                    {etf.name}
                  </a>
                </td>
                <td className="px-5 py-4 text-gray-500 dark:text-gray-400">{etf.provider}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-20">
                      <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                        <div
                          className={`h-1.5 rounded-full ${i === 0 ? 'bg-blue-500' : 'bg-gray-400 dark:bg-gray-500'}`}
                          style={{ width: feeBarWidth(etf.fee) }}
                        />
                      </div>
                    </div>
                    <span className={`tabular-nums font-semibold ${i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>
                      {pct(etf.fee)}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4 text-right tabular-nums text-gray-800 dark:text-gray-200">
                  {etf.nowVal > 0 ? (
                    <>
                      <div className="font-medium">{etf.nowVal.toLocaleString()}원</div>
                      <div className={`text-xs ${returnColor(etf.changeRate)}`}>
                        {etf.changeVal > 0 ? '+' : ''}{etf.changeVal.toLocaleString()}
                      </div>
                    </>
                  ) : '-'}
                </td>
                <td className="px-5 py-4 text-right tabular-nums text-gray-600 dark:text-gray-400">
                  {etf.marketSum > 0 ? formatAum(etf.marketSum) : '-'}
                </td>
                <td className={`px-5 py-4 text-right tabular-nums ${returnColor(etf.threeMonthReturn)}`}>
                  {etf.threeMonthReturn !== 0 ? formatReturn(etf.threeMonthReturn) : '-'}
                </td>
                <td className={`px-5 py-4 text-right tabular-nums ${returnColor(etf.changeRate)}`}>
                  {etf.changeRate !== 0 ? formatReturn(etf.changeRate) : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일 */}
      <div className="divide-y dark:divide-gray-700 md:hidden">
        {etfs.map((etf, i) => (
          <div key={etf.itemcode} className={`p-4 ${i === 0 ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}`}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{medal(i)}</span>
                  <span className={`font-semibold ${i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>
                    {etf.name}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{etf.provider}</div>
              </div>
              <div className="text-right">
                <div className={`font-bold tabular-nums ${i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>
                  {pct(etf.fee)}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">총보수</div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
              {etf.nowVal > 0 && (
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {etf.nowVal.toLocaleString()}원{' '}
                  <span className={returnColor(etf.changeRate)}>
                    ({etf.changeVal > 0 ? '+' : ''}{etf.changeVal.toLocaleString()})
                  </span>
                </span>
              )}
              {etf.marketSum > 0 && <span>순자산 {formatAum(etf.marketSum)}</span>}
              {etf.threeMonthReturn !== 0 && (
                <span className={returnColor(etf.threeMonthReturn)}>3개월 {formatReturn(etf.threeMonthReturn)}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
