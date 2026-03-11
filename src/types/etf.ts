export interface EtfItem {
  name: string
  provider: string
  fee: number
}

export interface EtfCategory {
  code: string
  label: string
  top: EtfItem
  others: EtfItem[]
}

export interface EtfDetailItem extends EtfItem {
  itemcode: string
  nowVal: number
  changeVal: number
  changeRate: number
  nav: number
  marketSum: number
  threeMonthReturn: number
}

export interface CategoryDetail {
  code: string
  label: string
  description: string
  etfs: EtfDetailItem[]
  updatedAt: string
}
