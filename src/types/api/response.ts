// 定义API响应类型
export interface ApiResponse<T = []> {
  code: string
  msg: string
  result: T
}
