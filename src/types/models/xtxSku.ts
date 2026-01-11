// 类型定义
export interface Goods {
  specs: Spec[]
  skus: Sku[]
}

export interface EmitChange {
  skuId: number | string
  price: number
  oldPrice: number
  inventory: number
  specsText: string
}

export interface Spec {
  id: number | string
  name: string
  values: SpecValue[]
}

export interface SpecValue {
  name: string
  picture?: string
  selected?: boolean
  disabled?: boolean
}

export interface Sku {
  id: number | string
  price: number
  oldPrice: number
  inventory: number
  specs: {
    name: string
    valueName: string
  }[]
}
