// 封装倒计时逻辑函数
import { computed, onUnmounted, ref } from 'vue'
import dayjs from 'dayjs'
export const useCountDown = () => {
  // 定时器ID —— setInterval返回的类型因环境而异
  // 在浏览器环境中，它返回的是number类型 /  在Node.js环境中返回的是Timeout类型。
  const timer = ref<NodeJS.Timeout | null>(null)

  // 时间戳
  const time = ref<number>(0)

  // 实时进行时间格式化 ——> xx分xx秒
  const formatTime = computed(() => {
    return dayjs.unix(time.value).format('mm分ss秒')
  })

  // 2. 开启倒计时的函数
  const start = (currentTime: number) => {
    // 倒计时逻辑
    time.value = currentTime
    timer.value = setInterval(() => {
      time.value--
    }, 1000)
  }

  // 组件销毁时清除定时器
  onUnmounted(() => {
    if (timer.value) {
      clearInterval(timer.value)
    }
  })
  return {
    formatTime,
    start,
  }
}
