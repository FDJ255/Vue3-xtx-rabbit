import { ref } from 'vue'
import 'element-plus/es/components/message/style/css'
import { ElMessage } from 'element-plus'
import { useCartStore } from '@/stores/index'
import { useDetail } from './useDetail'

export function useDetailCart() {
  const CartStore = useCartStore()
  const { detailList } = useDetail()

  // 商品数量组件默认值 - 默认为1
  const count = ref(1)

  // 商品规格选择信息
  const skuObj = ref()

  // 返回商品规格选择信息
  const SkuChange = (sku:object): void => {
    skuObj.value = sku
    console.log(skuObj.value)
  }

  // 加入购物车 —— 判断是否勾选商品信息是否全面
  const addCart = () => {
    if (skuObj.value?.skuId) {
      CartStore.addCart({
        id: detailList.value.id,
        name: detailList.value.name,
        picture: detailList.value.mainPictures[0],
        price: skuObj.value.price,
        count: count.value,
        skuId: skuObj.value.skuId,
        attrsText: skuObj.value.specsText,
        selected: true,
      })
      ElMessage.success('加入购物车成功')
    } else {
      ElMessage.warning('请勾选商品规格')
    }
  }

  return {
    count,
    SkuChange,
    addCart,
  }
}
