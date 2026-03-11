interface Props {
  message?: string
  detail?: string
  onRetry?: () => void
}

export default function ErrorState({ message, detail, onRetry }: Props) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950">
      <p className="font-medium text-red-600 dark:text-red-400">{message}</p>
      {detail && <p className="mt-1 text-sm text-red-400">{detail}</p>}
      {onRetry && (
        <button
          className="mt-4 rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
          onClick={onRetry}
        >
          다시 시도
        </button>
      )}
    </div>
  )
}
