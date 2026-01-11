// 获取订单页面信息类型接口
export interface CheckoutLists {
  userAddresses: Address[]
  goods: Goods[]
  summary: Summary
}

interface Address {
  id: string
  receiver: string
  contact: string
  provinceCode: string
  cityCode: string
  address: string
  isDefault: number
  fullLocation: string
  postalCode: string | null
  addressTags: string | null
}

interface Goods {
  id: string
  name: string
  priture: string
  count: number
  skuId: string
  attrsText: string
  price: string
  payPrice: string
  totalPrice: string
  totalPayPrice: string
}

interface Summary {
  goodsCount: number
  totalPrice: number
  totalPayPrice: number
  postFee: number
  discountPrice: number
}

// 提交订单类型接口
export interface SubmitOrder {
  id: string
  deliveryTimeType: number
  payType: number
  payChannel: number
  goods: Good[]
  addressId: string
}

type Good = {
  id: string
  count: number
}
