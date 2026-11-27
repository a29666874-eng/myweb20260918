export type CaseType =
  | '買賣過戶'
  | '繼承登記'
  | '贈與登記'
  | '抵押設定'
  | '抵押塗銷'
  | '其他'

export type CaseStatus =
  | '準備中'
  | '已送件'
  | '補件中'
  | '審核中'
  | '已完成'

export interface DocItem {
  id: string
  name: string
  done: boolean
}

export interface LandCase {
  id: string
  title: string
  caseNumber: string
  type: CaseType
  office: string
  status: CaseStatus
  notes: string
  docs: DocItem[]
  createdAt: string
  updatedAt: string
}

export const CASE_TYPES: CaseType[] = [
  '買賣過戶',
  '繼承登記',
  '贈與登記',
  '抵押設定',
  '抵押塗銷',
  '其他',
]

export const CASE_STATUSES: CaseStatus[] = [
  '準備中',
  '已送件',
  '補件中',
  '審核中',
  '已完成',
]

export const DOC_TEMPLATES: Record<CaseType, string[]> = {
  買賣過戶: [
    '身分證正反面影本',
    '印鑑證明',
    '印鑑章',
    '土地／建物所有權狀',
    '買賣契約書',
    '稅單（土增稅／契稅）',
  ],
  繼承登記: [
    '被繼承人除戶謄本',
    '繼承人戶籍謄本',
    '繼承系統表',
    '印鑑證明',
    '印鑑章',
    '遺產稅繳清／免稅證明',
  ],
  贈與登記: [
    '身分證正反面影本',
    '印鑑證明',
    '印鑑章',
    '土地／建物所有權狀',
    '贈與契約書',
    '贈與稅相關證明',
  ],
  抵押設定: [
    '身分證正反面影本',
    '印鑑證明',
    '印鑑章',
    '土地／建物所有權狀',
    '抵押權設定契約書',
  ],
  抵押塗銷: [
    '身分證正反面影本',
    '印鑑證明',
    '印鑑章',
    '他項權利證明書',
    '塗銷同意書／清償證明',
  ],
  其他: ['身分證正反面影本', '印鑑證明', '印鑑章', '相關證明文件'],
}
