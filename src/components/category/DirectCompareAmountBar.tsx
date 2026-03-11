interface Preset { label: string; value: number }

interface Props {
  amount: number
  presets: Preset[]
  feeDiff: number
  onAmountChange: (v: number) => void
}

function formatWon(n: number) {
  if (n >= 100_000_000) return (n / 100_000_000).toFixed(1) + '억원'
  if (n >= 10_000) return Math.round(n / 10_000) + '만원'
  return n.toLocaleString() + '원'
}

export default function DirectCompareAmountBar({ amount, presets, feeDiff, onAmountChange }: Props) {
  return (
    <div className="mt-3 rounded-lg border border-dashed border-gray-300 px-4 py-3 dark:border-gray-600">
      <div className="flex flex-wrap items-center gap-3">
        <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">투자금액</span>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.label}
              className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
                amount === p.value
                  ? 'border-blue-500 bg-blue-500 text-white'
                  : 'border-gray-300 text-gray-600 hover:border-blue-400 dark:border-gray-600 dark:text-gray-400'
              }`}
              onClick={() => onAmountChange(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
        {feeDiff > 0 && (
          <div className="ml-auto text-right">
            <span className="text-xs text-gray-500 dark:text-gray-400">10년 차이</span>
            <span className="ml-1.5 font-bold text-red-500 dark:text-red-400">{formatWon(feeDiff * 10)}</span>
          </div>
        )}
      </div>
    </div>
  )
}
