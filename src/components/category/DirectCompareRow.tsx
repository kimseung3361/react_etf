import { ReactNode } from 'react'

interface Props {
  label?: string
  highlight?: boolean
  left: ReactNode
  right: ReactNode
  labelSlot?: ReactNode
}

export default function DirectCompareRow({ label, highlight, left, right, labelSlot }: Props) {
  return (
    <div className={`grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 ${highlight ? 'bg-gray-50 dark:bg-gray-800/50' : ''}`}>
      <div className="text-right">{left}</div>
      <div className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
        {labelSlot ?? label}
      </div>
      <div>{right}</div>
    </div>
  )
}
