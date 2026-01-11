import { defineStore } from 'pinia'
import { LoginAPIS } from '@/apis/index'
import { useCartStore } from '@/stores/index'
import { ref } from 'vue'
import { CartAPIS } from '@/apis/index'
import type { MergeCartLists } from '@/types'
const useLoginStore = defineStore(
  'login',
  () => {
    const CartStore = useCartStore()

    // 用户信息
    const userInfomation = ref()

    // 用户登录 —— 获取用户信息
    const PostLogin = async (ruleForm: object) => {
      const res = await LoginAPIS.PostLogin(ruleForm)
      userInfomation.value = res.result

      // 合并购物车
      await CartAPIS.MergeCart(
        CartStore.cartList.map((item: MergeCartLists) => {
          return {
            skuId: item.skuId,
            selected: item.selected,
            count: item.count,
          }
        })
      )
      // 重新获取购物车列表
      CartStore.fineNewCart()
    }

    // 清除用户信息
    const clearLogin = () => {
      userInfomation.value = undefined
      localStorage.removeItem('login')
      CartStore.clearCart()
    }
    return {
      userInfomation,
      PostLogin,
      clearLogin,
    }
  },
  {
    persist: true,
  }
)

export default useLoginStore

/*
  具体工作原理：
  (1)Pinia 的持久化插件（如 pinia-plugin-persistedstate）会自动将 store 的状态保存到本地存储（如 localStorage）中，并在页面刷新后自动恢复。
  (2)当设置 persist: true 时，插件会自动将 store 的所有状态序列化并保存到 localStorage 中
  (3)当页面刷新或重新加载时，插件会自动从 localStorage 中读取之前保存的状态，并将其恢复到 store 中
 */
