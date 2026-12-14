<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, defineProps, defineEmits } from 'vue'
import { useLessDesign } from '../../../../hooks'
import { requestAnimationFrame, cancelAnimationFrame, formatNumber } from './helper'
import { propTypes } from '../../../../utils/propTypes'

const { getPrefixCls } = useLessDesign()
const prefixCls = getPrefixCls('count-to')

const emit = defineEmits(['start', 'done'])

const props = defineProps({
  startVal: propTypes.number.def(0),
  endVal: propTypes.number.def(100),
  duration: propTypes.integer.def(3000),
  autoplay: propTypes.bool.def(true),
  decimals: propTypes.integer.def(0),
  decimal: propTypes.string.def('.'),
  separator: propTypes.string.def(','),
  prefix: propTypes.string.def(''),
  suffix: propTypes.string.def(''),
  useEasing: propTypes.bool.def(true),
  easingFn: propTypes.func.def((t, b, c, d) => {
    return c * (-Math.pow(2, -10 * t / d) + 1) * 1024 / 1023 + b
  })
})

const displayValue = ref<string>(formatNumber(props.startVal))


let localStartVal: number = props.startVal, localDuration: number = props.duration, printVal: number = 0,
  paused: boolean = false, startTime: number = 0, remaining: Nullable<number> = null, rAF: Nullable<Fn> = null,
  countDown = props.startVal > props.endVal


const start = () => {
  localStartVal = props.startVal
  localDuration = props.duration
  startTime = 0
  paused = false
  rAF = requestAnimationFrame(count)
}

const pauseResume = () => {
  if (paused) {
    resume()
    paused = false
  } else {
    pause()
    paused = true
  }
}
const pause = () => {
  cancelAnimationFrame(rAF)
}
const resume = () => {
  localStartVal += printVal
  localDuration += remaining
  startTime = 0
  requestAnimationFrame(count)
}
const reset = () => {
  displayValue.value = formatNumber(props.startVal)
  startTime = 0
  cancelAnimationFrame(rAF)
}

const count = (timestamp) => {
  if (startTime === 0) startTime = timestamp
  const progress = timestamp - startTime
  remaining = localDuration - progress

  if (props.useEasing) {
    if (countDown) {
      printVal = localStartVal - props.easingFn(progress, 0, localStartVal - props.endVal, localDuration)
    } else {
      printVal = props.easingFn(progress, localStartVal, props.endVal - localStartVal, localDuration)
    }
  } else {
    if (countDown) {
      printVal = localStartVal - ((localStartVal - props.endVal) * (progress / localDuration))
    } else {
      printVal = localStartVal + (props.endVal - localStartVal) * (progress / localDuration)
    }
  }
  if (countDown) {
    printVal = printVal < props.endVal ? props.endVal : printVal
  } else {
    printVal = printVal > props.endVal ? props.endVal : printVal
  }

  displayValue.value = formatNumber(printVal)
  if (progress < localDuration) {
    rAF = requestAnimationFrame(count)
  } else {
    emit('done')
  }
}

watch(() => props.startVal, () => {
  if (props.autoplay) start()
})
watch(() => props.endVal, () => {
  if (props.autoplay) start()
})

onMounted(() => {
  if (props.autoplay) start()
  emit('start')
})
onBeforeUnmount(() => {
  cancelAnimationFrame(rAF)
})
</script>

<template>
  <span :class="prefixCls">
    {{ displayValue }}
  </span>
</template>

<style lang="less" scoped>
@prefix-cls: ~'@{nsp}-count-to';

.@{prefix-cls} {

}
</style>
