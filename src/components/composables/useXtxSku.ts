import { watchEffect } from 'vue'
import getPowerSet from '../XtxSku/power-set'
import type { Spec, SpecValue, Sku, Goods, EmitChange } from '@/types'

export function useXtxSku(
  goods: Goods,
  emit: (event: 'change', payload: EmitChange | Record<string, never>) => void
) {
  // 规格分隔符
  const spliter = '★'
  /**
   * 根据skus数据得到路径字典对象
   * @param skus 所有SKU数据
   * @returns 路径字典对象
   */
  const getPathMap = (skus: Sku[]): Record<string, (number | string)[]> => {
    const pathMap: Record<string, (number | string)[]> = {}
    if (skus && skus.length > 0) {
      skus.forEach(sku => {
        // 1. 过滤出有库存有效的sku
        if (sku.inventory) {
          // 2. 得到sku属性值数组
          const specs = sku.specs.map(spec => spec.valueName)
          // 3. 得到sku属性值数组的子集
          const powerSet = getPowerSet(specs)
          // 4. 设置给路径字典对象
          powerSet.forEach(set => {
            const key = set.join(spliter)
            // 如果没有就先初始化一个空数组
            if (!pathMap[key]) {
              pathMap[key] = []
            }
            pathMap[key].push(sku.id)
          })
        }
      })
    }
    return pathMap
  }

  /**
   * 初始化禁用状态
   * @param specs 规格数组
   * @param pathMap 路径字典对象
   */
  function initDisabledStatus(specs: Spec[], pathMap: Record<string, (number | string)[]>): void {
    if (specs && specs.length > 0) {
      specs.forEach(spec => {
        spec.values.forEach(val => {
          // 设置禁用状态
          val.disabled = !pathMap[val.name]
        })
      })
    }
  }

  /**
   * 得到当前选中规格集合
   * @param specs 规格数组
   * @returns 选中规格名称数组
   */
  const getSelectedArr = (specs: Spec[]): (string | undefined)[] => {
    const selectedArr: (string | undefined)[] = []
    specs.forEach((spec, index) => {
      const selectedVal = spec.values.find(val => val.selected)
      if (selectedVal) {
        selectedArr[index] = selectedVal.name
      } else {
        selectedArr[index] = undefined
      }
    })
    return selectedArr
  }

  /**
   * 更新按钮的禁用状态
   * @param specs 规格数组
   * @param pathMap 路径字典对象
   */
  const updateDisabledStatus = (
    specs: Spec[],
    pathMap: Record<string, (number | string)[]>
  ): void => {
    // 遍历每一种规格
    specs.forEach((item, i) => {
      // 拿到当前选择的项目
      const selectedArr = getSelectedArr(specs)
      // 遍历每一个按钮
      item.values.forEach(val => {
        if (!val.selected) {
          selectedArr[i] = val.name
          // 去掉undefined之后组合成key
          const key = selectedArr.filter(value => value).join(spliter)
          val.disabled = !pathMap[key]
        }
      })
    })
  }

  // 初始化路径字典
  let pathMap: Record<string, (number | string)[]> = {}

  // 使用watchEffect初始化数据
  watchEffect(() => {
    // 得到所有字典集合
    pathMap = getPathMap(goods.skus)
    // 组件初始化的时候更新禁用状态
    initDisabledStatus(goods.specs, pathMap)
  })

  /**
   * 点击规格项的处理函数
   * @param item 规格项
   * @param val 规格值
   */
  const clickSpecs = (item: Spec, val: SpecValue): void => {
    if (val.disabled) return
    // 选中与取消选中逻辑
    if (val.selected) {
      val.selected = false
    } else {
      item.values.forEach(bv => {
        bv.selected = false
      })
      val.selected = true
    }
    // 点击之后再次更新选中状态
    updateDisabledStatus(goods.specs, pathMap)
    // 把选择的sku信息传出去给父组件
    // 触发change事件将sku数据传递出去
    const selectedArr = getSelectedArr(goods.specs).filter(value => value)
    // 如果选中得规格数量和传入得规格总数相等则传出完整信息(都选择了)
    // 否则传出空对象
    if (selectedArr.length === goods.specs.length) {
      // 从路径字典中得到skuId
      const key = selectedArr.join(spliter)
      // 确保pathMap中存在对应的键
      if (pathMap[key] && pathMap[key].length > 0) {
        const skuId = pathMap[key][0]
        const sku = goods.skus.find(s => s.id === skuId)
        // 传递数据给父组件
        if (sku) {
          emit('change', {
            skuId: sku.id,
            price: sku.price,
            oldPrice: sku.oldPrice,
            inventory: sku.inventory,
            specsText: sku.specs.reduce((p, n) => `${p} ${n.name}：${n.valueName}`, '').trim(),
          })
        }
      }
    } else {
      emit('change', {})
    }
  }

  return {
    clickSpecs,
  }
}
