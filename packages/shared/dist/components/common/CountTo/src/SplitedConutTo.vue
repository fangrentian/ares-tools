<script setup lang="ts">
import { computed } from 'vue'
import CountTo from './CountTo.vue'
import { useLessDesign } from '../../../../hooks/useLessDesign'
import { thousandsFormat } from '../../../../utils/common'
import { propTypes } from '../../../../utils/propTypes'

const { getPrefixCls } = useLessDesign()
const prefixCls = getPrefixCls('digit')

const props = defineProps({
  value: propTypes.number.def(0),
  split: propTypes.bool.def(false),
  thousand: propTypes.bool.def(true),
  color: propTypes.string.def('var(--hdb-color-primary)')
})

const thousandsNumList = computed((): string[] => {
  const thousandsNum = thousandsFormat(props.value)
  return thousandsNum.split('')
})
const numList = computed((): string[] => {
  const num = String(props.value)
  return num.split('')
})
</script>
<template>
  <div :class="[prefixCls]">
    <template v-if="split">
      <ul v-if="thousand">
        <li v-for="(item, index) of thousandsNumList" :key="index">
          <div v-if="item==','">{{ item }}</div>
          <div v-else class="digit" :style="{color}">
            <CountTo :endVal="Number(item)" />
          </div>
        </li>
      </ul>
      <ul v-else>
        <li v-for="(item, index) of numList" :key="index">
          <div class="digit" :style="{color}">
            <CountTo separator="" :endVal="Number(item)" />
          </div>
        </li>
      </ul>
    </template>
    <CountTo v-else separator="thousand ? ',' : ''" :endVal="Number(value)" />
  </div>
</template>
<style lang="less" scoped>
@prefix-cls: ~'@{nsp}-digit';

.@{prefix-cls} {

  ul {
    display: flex;
    justify-content: start;
    align-items: center;
    padding: 0;
    margin: 0;
  }

  li {
    list-style: none;
  }

  .digit {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
