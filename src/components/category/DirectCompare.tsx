'use client'

import { useState, useMemo } from 'react'
import type { EtfDetailItem } from '@/types/etf'
import { useEtfFormat } from '@/hooks/useEtfFormat'
import DirectCompareRow from './DirectCompareRow'
import DirectCompareSelector from './DirectCompareSelector'
import DirectCompareAmountBar from './DirectCompareAmountBar'

interface Props {
  etfs: EtfDetailItem[]
}

function formatWon(n: number) {
  if (n >= 100_000_000) return (n / 100_000_000).toFixed(1) + '억원'
  if (n >= 10_000) return Math.round(n / 10_000) + '만원'
  return n.toLocaleString() + '원'
}
function formatWonShort(n: number) {
  if (n >= 100_000_000) return (n / 100_000_000).toFixed(0) + '억'
  if (n >= 10_000) return Math.round(n / 10_000) + '만'
  return n.toLocaleString()
}

const amountPresets = [
  { label: '1,000만', value: 10_000_000 },
  { label: '5,000만', value: 50_000_000 },
  { label: '1억', value: 100_000_000 },
]

export default function DirectCompare({ etfs }: Props) {
  const { pct, formatAum, formatReturn, returnColor } = useEtfFormat()
  const [leftIdx, setLeftIdx] = useState(0)
  const [rightIdx, setRightIdx] = useState(1)
  const [amount, setAmount] = useState(10_000_000)

  const left = etfs[leftIdx] ?? null
  const right = etfs[rightIdx] ?? null

  const maxFee = useMemo(() => {
    if (!left || !right) return 1
    return Math.max(left.fee, right.fee) || 1
  }, [left, right])

  const feeBarWidth = (fee: number) => Math.max(4, (fee / maxFee) * 100).toFixed(1) + '%'

  const feeDiff = useMemo(() =>
    left && right ? Math.abs(Math.round(amount * (left.fee - right.fee))) : 0,
    [left, right, amount])

  if (!left || !right) return null

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="border-b bg-gray-50 px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">⚖️ ETF 직접 비교</span>
        <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">두 ETF를 선택해서 항목별 비교</span>
      </div>

      <DirectCompareSelector
        etfs={etfs}
        leftIdx={leftIdx}
        rightIdx={rightIdx}
        onLeftChange={setLeftIdx}
        onRightChange={setRightIdx}
      />

      {leftIdx !== rightIdx ? (
        <div className="px-5 pb-5">
          <div className="mb-3 grid grid-cols-[1fr_auto_1fr] gap-2 text-center">
            <div className="rounded-lg bg-blue-50 px-3 py-2 dark:bg-blue-950/40">
              <div className="text-xs text-blue-500 dark:text-blue-400">{left.provider}</div>
              <div className="text-sm font-semibold leading-tight text-blue-700 dark:text-blue-300">{left.name}</div>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-xs text-gray-400">항목</span>
            </div>
            <div className="rounded-lg bg-orange-50 px-3 py-2 dark:bg-orange-950/40">
              <div className="text-xs text-orange-500 dark:text-orange-400">{right.provider}</div>
              <div className="text-sm font-semibold leading-tight text-orange-700 dark:text-orange-300">{right.name}</div>
            </div>
          </div>

          <div className="divide-y rounded-lg border dark:divide-gray-700 dark:border-gray-700">
            {/* 총보수 */}
            <DirectCompareRow
              label="총보수"
              left={
                <span className={`font-bold tabular-nums ${left.fee <= right.fee ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>
                  {pct(left.fee)}
                  {left.fee < right.fee && <span className="ml-1 text-xs text-blue-500">✓ 저렴</span>}
                  <div className="mt-1 flex justify-end">
                    <div className="h-1.5 w-24 rounded-full bg-gray-100 dark:bg-gray-700">
                      <div className="h-1.5 rounded-full bg-blue-400" style={{ width: feeBarWidth(left.fee) }} />
                    </div>
                  </div>
                </span>
              }
              right={
                <span className={`font-bold tabular-nums ${right.fee <= left.fee ? 'text-orange-600 dark:text-orange-400' : 'text-gray-700 dark:text-gray-300'}`}>
                  {pct(right.fee)}
                  {right.fee < left.fee && <span className="ml-1 text-xs text-orange-500">✓ 저렴</span>}
                  <div className="mt-1">
                    <div className="h-1.5 w-24 rounded-full bg-gray-100 dark:bg-gray-700">
                      <div className="h-1.5 rounded-full bg-orange-400" style={{ width: feeBarWidth(right.fee) }} />
                    </div>
                  </div>
                </span>
              }
            />

            {/* 현재가 */}
            <DirectCompareRow
              label="현재가"
              left={
                <span className="tabular-nums text-sm text-gray-700 dark:text-gray-300">
                  {left.nowVal > 0 ? (
                    <>{left.nowVal.toLocaleString()}원
                      <div className={`text-xs ${returnColor(left.changeRate)}`}>
                        {left.changeVal > 0 ? '+' : ''}{left.changeVal.toLocaleString()}
                      </div>
                    </>
                  ) : '-'}
                </span>
              }
              right={
                <span className="tabular-nums text-sm text-gray-700 dark:text-gray-300">
                  {right.nowVal > 0 ? (
                    <>{right.nowVal.toLocaleString()}원
                      <div className={`text-xs ${returnColor(right.changeRate)}`}>
                        {right.changeVal > 0 ? '+' : ''}{right.changeVal.toLocaleString()}
                      </div>
                    </>
                  ) : '-'}
                </span>
              }
            />

            {/* 순자산 */}
            <DirectCompareRow
              label="순자산"
              left={
                <span className={`tabular-nums text-sm ${left.marketSum >= right.marketSum ? 'font-semibold text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>
                  {left.marketSum > 0 ? formatAum(left.marketSum) : '-'}
                </span>
              }
              right={
                <span className={`tabular-nums text-sm ${right.marketSum >= left.marketSum ? 'font-semibold text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>
                  {right.marketSum > 0 ? formatAum(right.marketSum) : '-'}
                </span>
              }
            />

            {/* 3개월 수익률 */}
            <DirectCompareRow
              label="3개월 수익률"
              left={<span className={`tabular-nums text-sm font-semibold ${returnColor(left.threeMonthReturn)}`}>{left.threeMonthReturn !== 0 ? formatReturn(left.threeMonthReturn) : '-'}</span>}
              right={<span className={`tabular-nums text-sm font-semibold ${returnColor(right.threeMonthReturn)}`}>{right.threeMonthReturn !== 0 ? formatReturn(right.threeMonthReturn) : '-'}</span>}
            />

            {/* 당일 등락 */}
            <DirectCompareRow
              label="당일 등락"
              left={<span className={`tabular-nums text-sm ${returnColor(left.changeRate)}`}>{left.changeRate !== 0 ? formatReturn(left.changeRate) : '-'}</span>}
              right={<span className={`tabular-nums text-sm ${returnColor(right.changeRate)}`}>{right.changeRate !== 0 ? formatReturn(right.changeRate) : '-'}</span>}
            />

            {/* 연간 수수료 */}
            <DirectCompareRow
              highlight
              labelSlot={
                <div>
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">연간 수수료</div>
                  <div className="text-xs text-gray-400 dark:text-gray-600">({formatWonShort(amount)} 기준)</div>
                </div>
              }
              left={<span className={`tabular-nums text-sm font-semibold ${left.fee <= right.fee ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>{formatWon(Math.round(amount * left.fee))}</span>}
              right={<span className={`tabular-nums text-sm font-semibold ${right.fee <= left.fee ? 'text-orange-600 dark:text-orange-400' : 'text-gray-700 dark:text-gray-300'}`}>{formatWon(Math.round(amount * right.fee))}</span>}
            />

            {/* 10년 수수료 */}
            <DirectCompareRow
              label="10년 수수료"
              highlight
              left={<span className={`tabular-nums text-sm font-semibold ${left.fee <= right.fee ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>{formatWon(Math.round(amount * left.fee * 10))}</span>}
              right={<span className={`tabular-nums text-sm font-semibold ${right.fee <= left.fee ? 'text-orange-600 dark:text-orange-400' : 'text-gray-700 dark:text-gray-300'}`}>{formatWon(Math.round(amount * right.fee * 10))}</span>}
            />
          </div>

          <DirectCompareAmountBar
            amount={amount}
            presets={amountPresets}
            feeDiff={feeDiff}
            onAmountChange={setAmount}
          />
        </div>
      ) : (
        <div className="px-5 pb-5 text-center text-sm text-gray-400 dark:text-gray-500">
          서로 다른 ETF를 선택해주세요.
        </div>
      )}
    </div>
  )
}
