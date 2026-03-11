export function useEtfFormat() {
  const pct = (fee: number) => (fee * 100).toFixed(3) + '%'

  const formatAum = (marketSum: number) => {
    const eok = marketSum / 100
    if (eok >= 10000) return (eok / 10000).toFixed(1) + '조'
    if (eok >= 1000) return (eok / 1000).toFixed(1) + '천억'
    return eok.toFixed(0) + '억'
  }

  const formatReturn = (val: number) => (val > 0 ? '+' : '') + val.toFixed(2) + '%'

  const returnColor = (val: number) => {
    if (val > 0) return 'text-red-500'
    if (val < 0) return 'text-blue-500'
    return 'text-gray-500'
  }

  return { pct, formatAum, formatReturn, returnColor }
}
