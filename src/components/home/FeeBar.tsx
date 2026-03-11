interface Props {
  value: number
  max: number
  subtle?: boolean
}

export default function FeeBar({ value, max, subtle }: Props) {
  const widthPct = max ? Math.max(2, Math.min(100, (value / max) * 100)) : 0

  return (
    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
      <div
        className={`h-2 rounded-full ${subtle ? 'bg-gray-500 dark:bg-gray-400' : 'bg-blue-600'}`}
        style={{ width: `${widthPct}%` }}
      />
    </div>
  )
}
