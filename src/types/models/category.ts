// 定义分类导航数据类型
export interface CategoryNavType {
  children: CategoryChildren[]
  goods: CategoryGoods[]
  id: string
  name: string
  picture: string
}

export interface CategoryChildren {
  children: CategoryChildren[] | null
  goods: CategoryGoods[] | null
  id: string
  name: string
  picture: string
}

// 二级分类列表 —— 全部商品整体数据类型接口
export interface AllCategoryGoods {
  id: string
  name: string
  picture: string
  children: AllCategoryGood[]
}

interface AllCategoryGood {
  id: string
  name: string
  picture: string
  parentId: null
  parentName: null
  goods: CategoryGoods[]
  categories: null
  brands: null
  saleProperties: null
}

interface CategoryGoods {
  id: string
  name: string
  desc: string
  price: string
  picture: string
  discount: null
  orderNum: number
}
