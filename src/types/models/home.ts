// 新鲜好物
export interface HomeNewType {
  id: string
  name: string
  desc: string
  price: string
  discount: null
  orderNum: number
}

// 人气推荐
export interface HomeHotType {
  id: string
  price: string
  title: string
  alt: string
}


export interface HomeListType {
  children: HomeChildren[]
  goods: HomeGoods[]
  id: string
  name: string
  picture: string
  saleInfo: string
}

export interface HomeChildren {
  id: string
  name: string
  parent: null
  layer: number
}

export interface HomeGoods {
  desc: string
  id: string
  name: string
  orderNum: number | null
  picture: string
  price: string
}
