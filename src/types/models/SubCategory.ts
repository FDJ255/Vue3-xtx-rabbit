export interface SubCategoryList {
  brands: [] | null
  categories: SubCategoryListChildren[]
  goods: SubCategoryListGoods[]
  id: string
  name: string
  parentId: string
  parentName: string
  picture: null
  saleProperties: [] | null
}

interface SubCategoryListChildren {
  id: string
  name: string
  parent: null
  layer: number
}

interface SubCategoryListGoods {
  desc: string
  id: string
  name: string
  orderNum: number | null
  picture: string
  price: string
}

export interface SubCategoryGoodsList {
  counts:number
  items:SubCategoryListGoods[]
  page:number
  pageSize:number
  pages:number
}
