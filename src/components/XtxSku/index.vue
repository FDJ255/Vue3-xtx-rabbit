<script setup lang="ts">
import { useXtxSku } from '@/components/composables/useXtxSku'
import type { Goods, EmitChange } from '@/types'

defineOptions({
  name: 'XtxGoodSku',
})

// 定义props
const props = defineProps({
  goods: {
    type: Object as () => Goods,
    // specs:所有的规格信息  skus:所有的sku组合
    default: () => ({ specs: [], skus: [] }),
  },
})

// 定义emit
const emit = defineEmits<{
  (e: 'change', value: EmitChange): void
  (e: 'change', value: object): void
}>()

const { clickSpecs } = useXtxSku(props.goods, emit)
</script>

<template>
  <div class="goods-sku">
    <dl v-for="item in props.goods.specs" :key="item.id">
      <dt>{{ item.name }}</dt>
      <dd>
        <template v-for="val in item.values" :key="val.name">
          <img
            :class="{ selected: val.selected, disabled: val.disabled }"
            @click="clickSpecs(item, val)"
            v-if="val.picture"
            :src="val.picture"
            :alt="val.name"
          />
          <span
            :class="{ selected: val.selected, disabled: val.disabled }"
            @click="clickSpecs(item, val)"
            v-else
          >
            {{ val.name }}
          </span>
        </template>
      </dd>
    </dl>
  </div>
</template>

<style scoped lang="scss">
@mixin sku-state-mixin {
  border: 1px solid #e4e4e4;
  margin-right: 10px;
  cursor: pointer;

  &.selected {
    border-color: $xtxColor;
  }

  &.disabled {
    opacity: 0.6;
    border-style: dashed;
    cursor: not-allowed;
  }
}

.goods-sku {
  padding-left: 10px;
  padding-top: 20px;

  dl {
    display: flex;
    padding-bottom: 20px;
    align-items: center;

    dt {
      width: 50px;
      color: #999;
    }

    dd {
      flex: 1;
      color: #666;

      > img {
        width: 50px;
        height: 50px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }

      > span {
        display: inline-block;
        height: 30px;
        line-height: 28px;
        padding: 0 20px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }
    }
  }
}
</style>
