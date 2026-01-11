// 订单相关类型定义

// SKU项类型
export interface SkuItem {
  id: string // 商品id
  spuId: string // 商品spu的id
  name: string // 商品名字
  quantity: number // 商品数量
  image: string // 商品图片地址
  realPay: number // 商品实付金额
  curPrice: number // 商品当前单价
  totalMoney: number // 商品金额合计
  properties: PropertyItem[] // 商品属性集合
  attrsText: string // 商品属性文字
}

// 商品属性项类型
export interface PropertyItem {
  propertyMainName: string // 属性名称，如 颜色
  propertyValueName: string // 属性值名称，如 黑色
}

// 分页响应类型
export interface PaginationResponse<T> {
  counts: number // 数据总条数
  items: T[] // 当前页数据项
  page: number // 当前页码
  pageSize: number // 每页条数
  pages: number // 总页数
}

// 我的订单 —— 订单类型
export interface Order {
  id: string
  countdown: number //订单倒计时 —— 剩余的秒数-1表示已经超时, 正数表示倒计时未结束
  createTime: string //订单创建时间
  orderState: number // 1: 待付款, 2: 待发货, 3: 待收货, 4: 待评价, 5: 已完成, 6: 已取消
  payChannel: number //订单支付渠道 —— 1支付宝, 2微信
  payLatestTime: string //订单付款截止时间 —— 剩余的秒数, 通过格式化转换成分钟: 秒数
  payMoney: number //订单实付金额
  payType: number //订单支付方式 —— 1为在线支付, 2为货到付款
  postFee: number //订单邮费
  skus: SkuItem[] //订单商品sku的id集合
  totalMoney: number //订单金额合计
  totalNum: number //订单数量合计
}

// 订单参数类型
export interface OrderParams {
  orderState: number // 0: 全部, 1: 待付款, 2: 待发货, 3: 待收货, 4: 待评价, 5: 已完成, 6: 已取消
  page: number
  pageSize: number
}

export interface LikeListResponse {
  code: string
  msg: string
  result: [] // 根据实际数据结构定义具体类型
}
