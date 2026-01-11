import axios from 'axios'
import 'element-plus/es/components/message/style/css'
import { useLoginStore } from '@/stores/index'
import { ElMessage } from 'element-plus'


// ================================ 请求配置 ================================
// 扩展Axios的RequestConfig类型，添加metadata属性
declare module 'axios' {
  interface InternalAxiosRequestConfig {
    metadata?: {
      startTime: Date
    }
  }
}

// ================================ Axios实例创建 ================================
/**
 * 创建axios实例
 * 配置了基础URL、超时时间、请求头等基本参数
 */
const service = axios.create({
  baseURL: '/dev',
  timeout: Number(import.meta.env.VITE_APP_TIMEOUT) || 15000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  },
  transitional: {
    forcedJSONParsing: true,
    silentJSONParsing: false,
  },

  transformResponse: [
    function (data) {
      try {
        return JSON.parse(data)
      } catch (error) {
        console.log('数据解析错误:', error)
        return data
      }
    },
  ],
})

// ================================ 请求拦截器 ================================
service.interceptors.request.use(
  config => {
    // 添加请求时间戳，用于计算请求耗时
    config.metadata = {
      startTime: new Date(),
    }

    // 从Pinia状态管理中获取token并添加到请求头
    const LoginStore = useLoginStore()
    const token = LoginStore.userInfomation?.token
    if (token) {
      // 添加Authorization头
      config.headers['Authorization'] = `Bearer ${token}`
    }

    // 新版本Axios特性：添加请求元数据（元信息）
    config.metadata = { startTime: new Date() }

    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// ================================ 响应拦截器 ================================
service.interceptors.response.use(
  response => {
    // 计算请求耗时，用于性能分析
    if (response.config.metadata) {
      const endTime = new Date()
      const duration = endTime.getTime() - response.config.metadata.startTime.getTime()
      console.log(`请求耗时: ${duration}ms`)
    }

    const res = response.data
    // 根据业务状态码处理响应
    if (response.data.code !== '1') {
      const error = new Error(res.msg || '请求失败')

      // 抛出业务错误，让错误拦截器处理
      return Promise.reject(error)
    }
    return res
  },
  error => {
    // 根据不同的HTTP状态码显示不同的错误信息
    let message = '请求失败'

    if (error.response) {
      const LoginStore = useLoginStore()
      // 服务器返回了响应，但状态码不在2xx范围内
      const status = error.response.status

      switch (status) {
        case 400:
          message = error.response.data.message || '请求参数错误111'
          break
        case 401:
          message = '登录已过期，请重新登录'
          LoginStore.clearLogin()
          break
        case 403:
          message = '权限不足，无法访问该资源'
          break
        case 404:
          message = '请求的资源不存在'
          break
        case 422:
          message = '输入数据不符合要求，请检查后重试'
          break
        case 500:
          message = '服务器内部错误，请稍后重试'
          break
        case 502:
          message = '网关错误，请稍后重试'
          break
        case 503:
          message = '服务不可用，请稍后重试'
          break
        case 504:
          message = '网关超时，请稍后重试'
          break
        default:
          message = error.response.data.message || `请求失败，状态码: ${status}`
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      if (error.code === 'ECONNABORTED') {
        message = '请求超时，请稍后重试'
      } else {
        message = '网络连接异常，请检查您的网络设置'
      }
    } else {
      // 在设置请求时发生了错误
      message = error.message || '请求发生未知错误'
    }

    // 显示错误消息
    ElMessage({
      type: 'error',
      message,
      duration: 3000,
    })

    return Promise.reject(error)
  }
)

export default service
