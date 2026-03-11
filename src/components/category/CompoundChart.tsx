'use client'

import { useRef, useState, useEffect, useMemo } from 'react'
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import type { EtfDetailItem } from '@/types/etf'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler)

interface Props {
  etfs: EtfDetailItem[]
}

const COLORS = ['#3b82f6', '#94a3b8', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6']

const amountPresets = [
  { label: '1,000만', value: 10_000_000 },
  { label: '5,000만', value: 50_000_000 },
  { label: '1억', value: 100_000_000 },
]
const returnPresets = [5, 7, 10]
const yearOptions = [10, 20, 30]

function formatWon(n: number) {
  if (n >= 100_000_000) return (n / 100_000_000).toFixed(1) + '억원'
  if (n >= 10_000) return Math.round(n / 10_000) + '만원'
  return Math.round(n).toLocaleString() + '원'
}

export default function CompoundChart({ etfs }: Props) {
  const chartRef = useRef<HTMLCanvasElement | null>(null)
  const chartInstance = useRef<Chart | null>(null)
  const [amount, setAmount] = useState(10_000_000)
  const [returnRate, setReturnRate] = useState(7)
  const [years, setYears] = useState(30)

  const calcValue = (fee: number, year: number) =>
    amount * Math.pow(1 + returnRate / 100 - fee, year)

  const summary = useMemo(() => {
    if (etfs.length < 2) return null
    const best = etfs[0]
    const worst = etfs[etfs.length - 1]
    const diff = calcValue(best.fee, years) - calcValue(worst.fee, years)
    return { bestName: best.name, worstName: worst.name, diff }
  }, [etfs, amount, returnRate, years])

  const buildChartData = () => {
    const labels = Array.from({ length: years + 1 }, (_, i) => (i % 5 === 0 ? `${i}년` : ''))
    const datasets = etfs.map((etf, i) => {
      const color = COLORS[i] ?? '#94a3b8'
      const isFirst = i === 0
      return {
        label: etf.name,
        data: Array.from({ length: years + 1 }, (_, y) => Math.round(calcValue(etf.fee, y))),
        borderColor: color,
        backgroundColor: isFirst ? color + '18' : 'transparent',
        fill: isFirst,
        borderWidth: isFirst ? 2.5 : 1.5,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.3,
      }
    })
    return { labels, datasets }
  }

  const renderChart = () => {
    if (!chartRef.current) return
    if (chartInstance.current) chartInstance.current.destroy()

    const isDark = document.documentElement.classList.contains('dark')
    const gridColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'
    const tickColor = isDark ? '#9ca3af' : '#6b7280'

    chartInstance.current = new Chart(chartRef.current, {
      type: 'line',
      data: buildChartData(),
      options: {
        responsive: true,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label ?? ''}: ${formatWon(ctx.parsed.y ?? 0)}`,
            },
          },
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: tickColor, maxRotation: 0 },
          },
          y: {
            grid: { color: gridColor },
            ticks: {
              color: tickColor,
              callback: (val) => formatWon(Number(val)),
            },
          },
        },
      },
    })
  }

  useEffect(() => {
    renderChart()
    return () => { chartInstance.current?.destroy() }
  }, [])

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.data = buildChartData()
      chartInstance.current.update()
    }
  }, [amount, returnRate, years])

  const btnClass = (active: boolean) =>
    `rounded-full border px-3 py-1 text-xs transition-colors ${
      active
        ? 'border-blue-500 bg-blue-500 text-white'
        : 'border-gray-300 text-gray-600 hover:border-blue-400 dark:border-gray-600 dark:text-gray-400'
    }`

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="border-b bg-gray-50 px-5 py-3 dark:border-gray-700 dark:bg-gray-800">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">📈 복리 효과 시뮬레이터</span>
        <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">수수료 차이가 장기 복리로 얼마나 커지는지 확인</span>
      </div>

      <div className="flex flex-wrap items-center gap-4 px-5 py-4">
        <div className="flex items-center gap-2">
          <label className="shrink-0 text-sm font-medium text-gray-700 dark:text-gray-300">투자금액</label>
          <div className="flex gap-1.5">
            {amountPresets.map((p) => (
              <button key={p.label} className={btnClass(amount === p.value)} onClick={() => setAmount(p.value)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="shrink-0 text-sm font-medium text-gray-700 dark:text-gray-300">기대수익률</label>
          <div className="flex gap-1.5">
            {returnPresets.map((r) => (
              <button key={r} className={btnClass(returnRate === r)} onClick={() => setReturnRate(r)}>
                {r}%
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="shrink-0 text-sm font-medium text-gray-700 dark:text-gray-300">투자기간</label>
          <div className="flex gap-1.5">
            {yearOptions.map((y) => (
              <button key={y} className={btnClass(years === y)} onClick={() => setYears(y)}>
                {y}년
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-2">
        <canvas ref={chartRef} height={280} />
      </div>

      {summary && (
        <div className="mx-5 mb-4 rounded-lg bg-amber-50 px-4 py-3 dark:bg-amber-950/30">
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <span className="font-bold">{years}년 후</span>{' '}
            최저비용 <span className="font-semibold text-blue-700 dark:text-blue-300">{summary.bestName}</span>과{' '}
            최고비용 <span className="font-semibold text-red-600 dark:text-red-400">{summary.worstName}</span> 의 자산 차이:{' '}
            <span className="ml-1 font-bold text-red-600 dark:text-red-400">{formatWon(summary.diff)}</span>
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3 px-5 pb-4">
        {etfs.map((etf, i) => (
          <div key={etf.itemcode} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-5 rounded-full" style={{ backgroundColor: COLORS[i] ?? '#94a3b8' }} />
            <span className="text-xs text-gray-600 dark:text-gray-400">{etf.name}</span>
          </div>
        ))}
      </div>

      <div className="border-t px-5 py-3 dark:border-gray-700">
        <p className="text-xs text-gray-400 dark:text-gray-600">
          * 기대수익률(세전)에서 수수료를 차감한 순수익으로 복리 계산합니다. 실제 수익률은 다를 수 있습니다.
        </p>
      </div>
    </div>
  )
}
