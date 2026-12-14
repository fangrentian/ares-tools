/// <reference types="vite/client" />

import type { AxiosRequestConfig, RawAxiosRequestHeaders } from 'axios'
import { type DefineComponent, defineComponent } from 'vue'
import type { RouteRecordRaw } from 'vue-router'

/**
 * redirect: noredirect        当设置 noredirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'          设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * meta : {
 hidden: true              当设置 true 的时候该路由不会再侧边栏出现 如404，login等页面(默认 false)

 alwaysShow: true          当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式，
 只有一个时，会将那个子路由当做根路由显示在侧边栏，
 若你想不管路由下面的 children 声明的个数都显示你的根路由，
 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，
 一直显示根路由(默认 false)

 title: 'title'            设置该路由在侧边栏和面包屑中展示的名字

 icon: 'svg-name'          设置该路由的图标

 noCache: true             如果设置为true，则不会被 <keep-alive> 缓存(默认 false)

 breadcrumb: false         如果设置为false，则不会在breadcrumb面包屑中显示(默认 true)

 affix: true               如果设置为true，则会一直固定在tag项中(默认 false)

 noTagsView: true          如果设置为true，则不会出现在tag中(默认 false)

 activeMenu: '/dashboard'  显示高亮的路由路径

 canTo: true               设置为true即使hidden为true，也依然可以进行路由跳转(默认 false)

 permission: ['edit','add', 'delete']    设置该路由的权限
 }
 **/

interface RouteMetaCustom extends Record<string | number | symbol, unknown> {
	hidden?: boolean
	alwaysShow?: boolean
	title?: string
	icon?: string
	noCache?: boolean
	breadcrumb?: boolean
	affix?: boolean
	activeMenu?: string
	noTagsView?: boolean
	canTo?: boolean
	permission?: string[]
	validation?: boolean
	[propName: string]: any
}

declare module '*.vue' {
	const component: DefineComponent<{}, {}, any>
	export default component
}

declare module 'vue-router' {
	interface RouteMeta extends RouteMetaCustom {}
}

type Component<T = any> =
	| ReturnType<typeof defineComponent>
	| (() => Promise<T>)

declare global {
	interface Window {
		webkitRequestAnimationFrame? : (callback: FrameRequestCallback) => number
		mozRequestAnimationFrame? : (callback: FrameRequestCallback) => number
		oRequestAnimationFrame? : (callback: FrameRequestCallback) => number
		msRequestAnimationFrame? : (callback: FrameRequestCallback) => number
		webkit?: Recordable
		chrome?: Recordable
		find?: Fn
	}

	interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children'> {
		name: string
		meta: RouteMetaCustom
		component?: Component | string
		children?: AppRouteRecordRaw[]
		props?: Recordable
		fullPath?: string
	}

	interface AppCustomRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'component' | 'children'> {
		name: string
		meta: RouteMetaCustom
		component: string
		path: string
		redirect: string
		children?: AppCustomRouteRecordRaw[]
	}

	interface Fn<T = any> {
		(...arg: any[]): T
	}

	interface AsyncFn<T = any> {
		(...arg: any[]): Promise<T>
	}

	type Nullable<T> = T | null | undefined

	type ElRef<T extends HTMLElement = HTMLDivElement> = Nullable<T>

	type Recordable<K extends string | number | symbol = string, T = any> = Record<
		K extends null | undefined ? string : K,
		T
	>

	type RemoveReadonly<T> = {
		-readonly [P in keyof T]: T[P]
	}

	type ComponentRef<T extends abstract new (...args: any) => any> = InstanceType<T>


	type TimeoutHandle = ReturnType<typeof setTimeout>
	type IntervalHandle = ReturnType<typeof setInterval>

	type ElementPlusInfoType = 'success' | 'info' | 'warning' | 'danger'

	type LayoutType = 'classic' | 'topLeft' | 'top' | 'cutMenu'


	interface ThemeTypes {
		elColorPrimary?: string
		leftMenuBorderColor?: string
		leftMenuBgColor?: string
		leftMenuBgLightColor?: string
		leftMenuBgActiveColor?: string
		leftMenuCollapseBgActiveColor?: string
		leftMenuTextColor?: string
		leftMenuTextActiveColor?: string
		logoTitleTextColor?: string
		logoBorderColor?: string
		topHeaderBgColor?: string
		topHeaderTextColor?: string
		topHeaderHoverColor?: string
		topToolBorderColor?: string
	}

	interface ImportMetaEnv {
		readonly VITE_NODE_ENV: string
		readonly VITE_SERVER_PORT?: string
		readonly VITE_SERVER_PROXY?: string
		readonly VITE_API_BASE_PATH: string
		readonly VITE_BASE_PATH: string
		readonly VITE_DROP_DEBUGGER: string
		readonly VITE_DROP_CONSOLE: string
		readonly VITE_SOURCEMAP: string
		readonly VITE_OUT_DIR: string
		readonly VITE_USE_BUNDLE_ANALYZER: string
		readonly VITE_USE_MOCK: string
		readonly VITE_USE_CSS_SPLIT: string
		readonly VITE_USE_ONLINE_ICON: string
		readonly VITE_HIDE_GLOBAL_SETTING: string
		readonly VITE_APP_COPYRIGHT: string
	}

	interface ImportMeta {
		readonly env: ImportMetaEnv
	}

	/*interface Document {
		startViewTransition: (callbackOptions?: ViewTransitionUpdateCallback) => ViewTransition
	}*/


	type LocaleType = 'zh-CN' | 'en' | string

	interface LocaleMapType {
		lang: LocaleType
		name?: string
	}

	type UiFrameworkLocaleType = {
		[K in LocaleType]: Recordable
	}

	interface UiFrameworkLocaleMapType {
		el?: UiFrameworkLocaleType
		vant?: UiFrameworkLocaleType
		[key: string]: UiFrameworkLocaleType
	}

	interface LocaleConfigType {
		lang: LocaleType
		name?: string
		uiFrameworkLocaleMap?: UiFrameworkLocaleMapType
	}

	type CurrentLocaleType = LocaleMapType & {
		uiFrameworkLocaleMap: {
			[K in keyof Omit<UiFrameworkLocaleMapType, string>]?: UiFrameworkLocaleType[LocaleType]
		}

	}
}
