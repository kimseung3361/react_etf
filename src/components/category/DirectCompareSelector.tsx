import type { EtfDetailItem } from '@/types/etf'

interface Props {
  etfs: EtfDetailItem[]
  leftIdx: number
  rightIdx: number
  onLeftChange: (i: number) => void
  onRightChange: (i: number) => void
}

export default function DirectCompareSelector({ etfs, leftIdx, rightIdx, onLeftChange, onRightChange }: Props) {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
      <select
        value={leftIdx}
        onChange={(e) => onLeftChange(Number(e.target.value))}
        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      >
        {etfs.map((etf, i) => (
          <option key={etf.itemcode} value={i}>{i === 0 ? '🥇 ' : ''}{etf.name}</option>
        ))}
      </select>

      <span className="text-center text-sm font-bold text-gray-400 dark:text-gray-500">vs</span>

      <select
        value={rightIdx}
        onChange={(e) => onRightChange(Number(e.target.value))}
        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
      >
        {etfs.map((etf, i) => (
          <option key={etf.itemcode} value={i}>{i === 0 ? '🥇 ' : ''}{etf.name}</option>
        ))}
      </select>
    </div>
  )
}
