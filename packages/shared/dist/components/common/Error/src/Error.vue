<script setup lang="ts">
import { propTypes } from '../../../../utils/propTypes'
import { useI18n } from '../../../../hooks/useI18n'
import { useLessDesign } from '../../../../hooks/useLessDesign'

const { getPrefixCls } = useLessDesign()
const prefixCls = getPrefixCls('error')

interface ErrorMap {
	url: string
	message: string
	buttonText: string
}

const { t: sharedT } = useI18n()


const props = defineProps({
	type: propTypes.string.validate((v: string) => ['404', '500', '403'].includes(v)).def('404'),
  	img403: String,
  	img404: String,
  	img500: String,
	tFn: (...args: Array<string>) => String,
})

const t = typeof props.tFn === 'function' ? props.tFn : sharedT


const errorMap: {
  [key: string]: ErrorMap
} = {
  '404': {
    url: props.img404,
    message: t('base.error.pageError'),
    buttonText: t('base.error.returnToHome')
  },
  '500': {
    url: props.img500,
    message: t('base.error.networkError'),
    buttonText: t('base.error.returnToHome')
  },
  '403': {
    url: props.img403,
    message: t('base.error.noPermission'),
    buttonText: t('base.error.returnToHome')
  }
}

const emit = defineEmits(['errorClick'])

const btnClick = () => {
	emit('errorClick', props.type)
}
</script>

<template>
  <img :class="prefixCls" :src="errorMap[type].url" alt="" />
</template>

<style lang="less" scoped>
@prefix-cls: ~'@{nsp}-error';

.@{prefix-cls} {
  max-width: 50%;
  margin: auto;
}
</style>
