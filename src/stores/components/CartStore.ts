import { defineStore } from 'pinia'
import type { GoodSkuType } from '@/types/index'
import { ref, computed, onMounted } from 'vue'
import { useLoginStore } from '@/stores/index'
import { CartAPIS } from '@/apis/index'
const useCartStore = defineStore(
  'cart',
  () => {
    const LoginStore = useLoginStore()

    // 购物车商品信息
    const cartList = ref()

    // 重新获取购物车
    const fineNewCart = async () => {
      const res = await CartAPIS.GetMemberCart()
      cartList.value = res.result
    }

    // 加入购物车 —— 登录状态则加入服务器，未登录则加入本地
    const addCart = async (goods: GoodSkuType) => {
      if (LoginStore.userInfomation?.token) {
        await CartAPIS.MemberCart(goods)
        fineNewCart()
      } else {
        const item = cartList.value.find((item: GoodSkuType) => goods.skuId === item.skuId)
        if (item) {
          item.count += goods.count
        } else {
          cartList.value.push(goods)
        }
      }
    }

    // 删除商品
    const delCart = async (SkuId: string) => {
      if (LoginStore.userInfomation?.token) {
        await CartAPIS.DeleteMemberCart(SkuId)
        fineNewCart()
      } else {
        cartList.value = cartList.value.filter((item: GoodSkuType) => SkuId !== item.skuId)
      }
    }

    // 清空购物车
    const clearCart = () => {
      cartList.value = []
      localStorage.removeItem('cart')
    }

    // 小购物车 —— 统计商品数量
    const cartTotal = computed(() => {
      return cartList.value.reduce((sun: number, item: GoodSkuType) => sun + item.count, 0)
    })

    // 小购物车 —— 统计商品总价
    const priceTotal = computed(() => {
      return cartList.value.reduce(
        (sun: number, item: GoodSkuType) => sun + Number(item.price) * item.count,
        0
      )
    })

    onMounted(() => {
      fineNewCart()
    })

    return {
      cartList,
      priceTotal,
      cartTotal,
      addCart,
      delCart,
      clearCart,
      fineNewCart,
    }
  },
  {
    persist: true,
  }
)

export default useCartStore
