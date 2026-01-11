import { useCartStore } from '@/stores/index'
import { computed, ref } from 'vue'
import 'element-plus/es/components/message/style/css'
import { useLoginStore } from '@/stores/index'
import router from '@/router/index'
import 'element-plus/es/components/message/style/css'
import { ElMessage } from 'element-plus'
import type { GoodSkuType } from '@/types'

export function selectCartList() {
  const LoginStore = useLoginStore()

  const CartStore = useCartStore()

  const selectNum = ref<boolean>(true)

  // 确认选择的商品总数
  const CountTotal = computed(() => {
    return CartStore.cartList
      .filter((item: GoodSkuType) => item.selected === true)
      .reduce((sun: number, item: GoodSkuType) => {
        return sun + item.count
      }, 0)
  })

  // 确认选择的商品总价
  const PriceTotal = computed(() => {
    return CartStore.cartList
      .filter((item: GoodSkuType) => item.selected === true)
      .reduce((sun: number, item: GoodSkuType) => {
        return sun + item.count * Number(item.price)
      }, 0)
  })

  // 全选按钮
  const isAll = computed(() => {
    return CartStore.cartList.every((item: GoodSkuType) => item.selected)
  })

  // 点击全选或反选
  const SelectAll = (selectId: boolean) => {
    CartStore.cartList.forEach((item: GoodSkuType) => {
      item.selected = selectId
    })
  }

  // 下单结算
  const Checklogin = () => {
    if (LoginStore.userInfomation?.token) {
      router.push('/checkout')
    } else {
      ElMessage.warning('请先进行登录！')
    }
  }

  return {
    CountTotal,
    PriceTotal,
    selectNum,
    isAll,
    SelectAll,
    Checklogin,
  }
}
