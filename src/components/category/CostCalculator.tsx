'use client'

import { useState, useMemo } from 'react'
import type { EtfDetailItem } from '@/types/etf'
import { useEtfFormat } from '@/hooks/useEtfFormat'

interface Props {
  etfs: EtfDetailItem[]
}

const presets = [
  { label: '100만', value: 1_000_000 },
  { label: '1,000만', value: 10_000_000 },
  { label: '1억', value: 100_000_000 },
  { label: '10억', value: 1_000_000_000 },
]

function formatWon(n: number) {
  if (n >= 100_000_000) return (n / 100_000_000).toFixed(2) + '억원'
  if (n >= 10_000) return (n / 10_000).toFixed(1) + '만원'
  return n.toLocaleString() + '원'
}

export default function CostCalculator({ etfs }: Props) {
  const { pct } = useEtfFormat()
  const [amount, setAmount] = useState(10_000_000)
  const [rawInput, setRawInput] = useState('10,000,000')

  const onInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '')
    const num = parseInt(raw, 10)
    if (!isNaN(num)) {
      setAmount(num)
      setRawInput(num.toLocaleString())
    } else {
      setAmount(0)
      setRawInput('')
    }
  }

  const setPreset = (value: number) => {
    setAmount(value)
    setRawInput(value.toLocaleString())
  }

  const minFee = useMemo(() => Math.min(...etfs.map((e) => e.fee)), [etfs])

  const rows = useMemo(() =>
    etfs.map((etf) => {
      const annualCost = Math.round(amount * etf.fee)
      const tenYearCost = annualCost * 10
      const extraCost = Math.round(amount * (etf.fee - minFee)) * 10
      return { ...etf, annualCost, tenYearCost, extraCost }
    }), [etfs, amount, minFee])

  const medal = (i: number) => i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}위`

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="border-b bg-gray-50 px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">💰 실비용 계산기</span>
        <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">투자금액 기준 연간·10년 수수료 비교</span>
      </div>

      <div className="flex flex-wrap items-center gap-3 px-5 py-4">
        <label className="shrink-0 text-sm font-medium text-gray-700 dark:text-gray-300">투자금액</label>
        <div className="flex items-center gap-2">
          <input
            value={rawInput}
            type="text"
            inputMode="numeric"
            className="w-44 rounded-lg border border-gray-300 px-3 py-2 text-right text-sm tabular-nums focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            placeholder="10,000,000"
            onChange={onInput}
          />
          <span className="text-sm text-gray-500 dark:text-gray-400">원</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                amount === preset.value
                  ? 'border-blue-500 bg-blue-500 text-white'
                  : 'border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600 dark:border-gray-600 dark:text-gray-400'
              }`}
              onClick={() => setPreset(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 데스크탑 테이블 */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead className="border-y bg-gray-50 text-xs text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
            <tr>
              <th className="px-5 py-3 text-left">ETF 명</th>
              <th className="px-5 py-3 text-right">총보수</th>
              <th className="px-5 py-3 text-right">연간 수수료</th>
              <th className="px-5 py-3 text-right">10년 수수료</th>
              <th className="px-5 py-3 text-right">1위 대비 손실액 (10년)</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-700">
            {rows.map((row, i) => (
              <tr
                key={row.itemcode}
                className={i === 0 ? 'bg-blue-50/40 dark:bg-blue-950/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}
              >
                <td className={`px-5 py-3 font-medium ${i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>
                  <span className="mr-1.5 text-xs">{medal(i)}</span>{row.name}
                </td>
                <td className="px-5 py-3 text-right tabular-nums text-gray-600 dark:text-gray-400">{pct(row.fee)}</td>
                <td className={`px-5 py-3 text-right tabular-nums ${i === 0 ? 'font-semibold text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>
                  {formatWon(row.annualCost)}
                </td>
                <td className={`px-5 py-3 text-right tabular-nums ${i === 0 ? 'font-semibold text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>
                  {formatWon(row.tenYearCost)}
                </td>
                <td className="px-5 py-3 text-right tabular-nums">
                  {i === 0
                    ? <span className="text-xs text-blue-500 dark:text-blue-400">최저비용</span>
                    : <span className="font-semibold text-red-500 dark:text-red-400">+{formatWon(row.extraCost)}</span>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일 카드 */}
      <div className="divide-y dark:divide-gray-700 md:hidden">
        {rows.map((row, i) => (
          <div key={row.itemcode} className={`px-4 py-3 ${i === 0 ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}`}>
            <div className="flex items-center justify-between">
              <div className={`font-medium text-sm ${i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>
                <span className="mr-1 text-xs">{medal(i)}</span>{row.name}
              </div>
              {i === 0
                ? <span className="text-xs text-blue-500 dark:text-blue-400">최저비용</span>
                : <span className="text-xs font-semibold text-red-500 dark:text-red-400">+{formatWon(row.extraCost)} (10년)</span>
              }
            </div>
            <div className="mt-1.5 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span>총보수 <b className="text-gray-700 dark:text-gray-300">{pct(row.fee)}</b></span>
              <span>연간 <b className={i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}>{formatWon(row.annualCost)}</b></span>
              <span>10년 <b className={i === 0 ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}>{formatWon(row.tenYearCost)}</b></span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t px-5 py-3 dark:border-gray-700">
        <p className="text-xs text-gray-400 dark:text-gray-600">
          * 수익률 변동은 반영하지 않으며, 총보수만 기준으로 단순 계산합니다.
        </p>
      </div>
    </div>
  )
}
