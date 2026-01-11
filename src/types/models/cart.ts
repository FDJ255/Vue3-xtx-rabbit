export interface CartLists {
  id: string
  skuId: string
  name: string
  attrsText: string
  specs: string
  picture: string
  price: string
  nowPrice: string
  nowOriginalPrice: string
  selected: boolean
  stock: number
  count: number
  isEffective: boolean
  discount: null
  isCollect: boolean
  postFee: number
}

export interface MerCart {
  skuId: string
  count: number
  selected: string
}
