'use client'

import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ExplainModal({ open, onClose }: Props) {
  useEffect(() => {
    document.body.className = open ? 'overflow-hidden' : ''
    return () => { document.body.className = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900 animate-in fade-in zoom-in-95 duration-200">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b px-6 py-4 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <span className="font-bold text-gray-900 dark:text-gray-100">TOP ETF 사용 안내</span>
          </div>
          <button
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* 내용 */}
        <div className="space-y-5 px-6 py-5">
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            같은 지수를 추종하는 ETF라도{' '}
            <span className="font-semibold text-gray-900 dark:text-gray-100">실제 부담 비용</span>은
            운용사마다 다릅니다. TOP ETF는 이 비용을 한눈에 비교해 가장 유리한 ETF를 찾을 수 있도록 도와줍니다.
          </p>

          <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">비용 구조</p>
            <div className="space-y-2.5">
              {[
                { num: '1', color: 'blue', title: '총보수 (TER)', desc: '운용사가 공시하는 연간 운용 수수료. 보통 광고에 나오는 숫자.' },
                { num: '2', color: 'orange', title: '기타비용', desc: '지수 사용료, 보관료, 감사비용 등 총보수에 포함되지 않는 숨겨진 비용.' },
                { num: '3', color: 'purple', title: '매매수수료', desc: 'ETF 내부에서 종목을 사고팔 때 발생하는 거래 비용.' },
              ].map(({ num, color, title, desc }) => (
                <div key={num} className="flex items-start gap-3">
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-${color}-100 text-xs font-bold text-${color}-600 dark:bg-${color}-900 dark:text-${color}-300`}>
                    {num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{title}</p>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 dark:border-red-900 dark:bg-red-950/40">
              <p className="text-xs text-red-700 dark:text-red-300">
                <span className="font-bold">실부담비용 = 총보수 + 기타비용 + 매매수수료</span><br />
                총보수만 보고 선택하면 실제로는 더 비쌀 수 있습니다.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">이렇게 사용하세요</p>
            <ol className="space-y-1.5 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2"><span className="text-base">🔍</span> 상단 탭에서 투자하고 싶은 지수를 선택</li>
              <li className="flex items-center gap-2"><span className="text-base">📊</span> 카드에서 비용이 가장 낮은 ETF 확인</li>
              <li className="flex items-center gap-2"><span className="text-base">📋</span> 자세히 비교하기로 운용사별 전체 비교</li>
            </ol>
          </div>
        </div>

        {/* 푸터 */}
        <div className="border-t px-6 py-3 dark:border-gray-700">
          <p className="text-center text-xs text-gray-400 dark:text-gray-600">
            데이터 출처: 네이버 금융 · 실부담비용은 직전 회계연도 기준입니다
          </p>
        </div>
      </div>
    </div>
  )
}
