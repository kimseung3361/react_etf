import { NextRequest, NextResponse } from 'next/server'
import { CATEGORIES, fetchEtfFee, fetchNaverEtfList } from '@/lib/etf-codes'
import type { EtfDetailItem } from '@/lib/etf-codes'

interface DetailResponse {
  code: string
  label: string
  description: string
  etfs: EtfDetailItem[]
  updatedAt: string
}

const cache = new Map<string, { data: DetailResponse; timestamp: number }>()
const CACHE_TTL_MS = 60 * 60 * 1000

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params
  const cat = CATEGORIES[code]

  if (!cat) {
    return NextResponse.json({ error: '카테고리를 찾을 수 없습니다.' }, { status: 404 })
  }

  const cached = cache.get(code)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return NextResponse.json(cached.data)
  }

  const [marketMap, feeResults] = await Promise.all([
    fetchNaverEtfList(),
    Promise.all(
      cat.detailItemcodes.map(async (itemcode) => ({
        itemcode,
        item: await fetchEtfFee(itemcode),
      })),
    ),
  ])

  const etfs: EtfDetailItem[] = feeResults
    .filter((r) => r.item !== null)
    .map((r) => {
      const market = marketMap.get(r.itemcode)
      return {
        itemcode: r.itemcode,
        name: r.item!.name,
        provider: r.item!.provider,
        fee: r.item!.fee,
        nowVal: market?.nowVal ?? 0,
        changeVal: market?.changeVal ?? 0,
        changeRate: market?.changeRate ?? 0,
        nav: market?.nav ?? 0,
        marketSum: market?.marketSum ?? 0,
        threeMonthReturn: market?.threeMonthReturn ?? 0,
      }
    })
    .sort((a, b) => a.fee - b.fee)

  const data: DetailResponse = {
    code: cat.code,
    label: cat.label,
    description: cat.description,
    etfs,
    updatedAt: new Date().toISOString(),
  }

  cache.set(code, { data, timestamp: Date.now() })
  return NextResponse.json(data)
}
