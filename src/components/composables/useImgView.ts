import { ref, watch } from 'vue'
import { useMouseInElement } from '@vueuse/core'

// 图片列表
export function useImgView() {
  const activeIndex = ref(0)

  const imgIndex = (index: number) => {
    activeIndex.value = index
  }

  const target = ref(null)

  const { elementX, elementY, isOutside } = useMouseInElement(target)

  // 3. 控制滑块跟随鼠标移动（监听elementX/Y变化，一旦变化 重新设置left/top）
  const left = ref(0)
  const top = ref(0)

  const positionX = ref(0)
  const positionY = ref(0)

  watch([elementX, elementY, isOutside], () => {
    // 如果鼠标没有移入到盒子里面 直接不执行后面的逻辑
    if (isOutside.value) return

    // 有效范围内控制滑块距离
    // 横向
    if (elementX.value > 100 && elementX.value < 300) {
      left.value = elementX.value - 100
    }
    // 纵向
    if (elementY.value > 100 && elementY.value < 300) {
      top.value = elementY.value - 100
    }

    // 处理边界
    if (elementX.value > 300) {
      left.value = 200
    }
    if (elementX.value < 100) {
      left.value = 0
    }

    if (elementY.value > 300) {
      top.value = 200
    }
    if (elementY.value < 100) {
      top.value = 0
    }

    // 控制大图的显示
    positionX.value = -left.value * 2
    positionY.value = -top.value * 2
  })

  return {
    target,
    left,
    top,
    positionX,
    positionY,
    activeIndex,
    isOutside,
    imgIndex
  }
}
