import { PersistenceOptions } from 'pinia-plugin-persistedstate';
import { StoreDefinition } from 'pinia';

interface AppState {
    title: string;
    copyright: string;
    pageLoading: boolean;
    greyMode: boolean;
    isDark: boolean;
    temp: Recordable;
    isWechatEnv: boolean;
    isAppEnv: boolean;
    isWebViewEnv: boolean;
    iosWxEntryUrl: string;
    [propName: string]: any;
}
/**
 * @author: ares
 * @date: 2026/8/16 08:58
 * @description: 初始化app store
 * @param initStore 配置项
 * @returns AppState 实例
 */
declare const initAppStore: (initStore?: Partial<AppState>) => AppState;
/**
 * @author: ares
 * @date: 2026/8/16 09:14
 * @description: 定义app store
 * @param id store id
 * @param initStore 配置项
 * @param storePersist 持久化配置
 * @param getters 获取器
 * @param actions 操作
 * @returns StoreDefinition 实例
 */
declare const defineAppStore: (id?: string, initStore?: Partial<AppState>, storePersist?: PersistenceOptions | PersistenceOptions[], getters?: Record<string, (state: AppState) => any>, actions?: Record<string, (...args: any[]) => any>) => StoreDefinition;
/**
 * @author: ares
 * @date: 2026/8/16 09:21
 * @description: 定义app store，在组件外使用
 * @param definedAppStore
 * @returns Store 实例
 */
declare const defineAppStoreWithOut: (definedAppStore: StoreDefinition) => ReturnType<StoreDefinition>;

interface AuthState {
    token: string;
    tokenKey: string;
    userInfo?: Recordable;
    avatar?: string;
    isDebugUsers: boolean;
    [propName: string]: any;
}
/**
 * @author: ares
 * @date: 2026/8/16 08:58
 * @description: 初始化auth store
 * @param initStore 配置项
 * @returns AuthState 实例
 */
declare const initAuthStore: (initStore?: Partial<AuthState>) => AuthState;
/**
 * @author: ares
 * @date: 2026/8/16 09:14
 * @description: 定义auth store
 * @param id store id
 * @param initStore 配置项
 * @param storePersist 持久化配置
 * @param getters 获取器
 * @param actions 操作
 * @returns StoreDefinition 实例
 */
declare const defineAuthStore: (id?: string, initStore?: Partial<AuthState>, storePersist?: PersistenceOptions | PersistenceOptions[], getters?: Record<string, (state: AuthState) => any>, actions?: Record<string, (...args: any[]) => any>) => StoreDefinition;
/**
 * @author: ares
 * @date: 2026/8/16 09:21
 * @description: 定义auth store，在组件外使用
 * @param definedAuthStore
 * @returns Store 实例
 */
declare const defineAuthStoreWithOut: (definedAuthStore: StoreDefinition) => ReturnType<StoreDefinition>;

interface LocaleState {
    currentLocale: CurrentLocaleType;
    isSimplifiedChinese: boolean;
    localeMap: Required<LocaleMapType>[];
}
/**
 * @author: ares
 * @date: 2026/8/17 09:37
 * @description: 获取UI框架的多语言配置
 */
declare const getUiFrameworkLocaleMap: (uiFrameworkLocaleMaps: UiFrameworkLocaleMapType) => UiFrameworkLocaleMapType;
/**
 * @author: ares
 * @date: 2026/8/17 10:42
 * @description: 更新当前语言
 * @param lang 语言
 * @param uiFrameworkLocaleMap UI 框架的多语言配置
 * @returns currentLocale 配置
 */
declare const updateCurrentLocale: (lang: LocaleType, uiFrameworkLocaleMap: UiFrameworkLocaleMapType) => CurrentLocaleType;
/**
 * @author: ares
 * @date: 2026/8/17 10:06
 * @description: 定义多语言 store
 * @param uiFrameworkLocaleMapCloned UI 框架的多语言配置
 * @param localeMap 多语言配置
 * @param defaultLang 默认语言
 * @returns LocaleState 实例
 */
declare const defineLocale: (uiFrameworkLocaleMapCloned: UiFrameworkLocaleMapType, localeMap?: Required<LocaleMapType>[], defaultLang?: string) => {
    uiFrameworkLocaleMap: UiFrameworkLocaleMapType;
    localeModules: LocaleState;
};
/**
 * @author: ares
 * @date: 2026/8/17 10:48
 * @description: 定义多语言 store
 * @param id store 名称
 * @param initStore 配置项
 * @param storePersist 持久化配置
 * @param getters 获取器
 * @param actions 操作
 * @param localeState 定义store后得到的原始配置
 * @param uiFrameworkLocaleMapCloned UI 框架的多语言配置
 * @returns StoreDefinition 实例
 */
declare const defineLocaleStore: (id: string, initStore: Partial<LocaleState>, storePersist: PersistenceOptions | PersistenceOptions[], getters: Record<string, (state: LocaleState) => any>, actions: Record<string, (...args: any[]) => any>, localeState: LocaleState, uiFrameworkLocaleMapCloned: UiFrameworkLocaleMapType) => StoreDefinition;
/**
 * @author: ares
 * @date: 2026/8/17 10:35
 * @description: 定义多语言 store，在组件外使用
 * @param definedLocaleStore 定义的多语言 store
 * @returns Store 实例
 */
declare const defineLocaleStoreWithOut: (definedLocaleStore: StoreDefinition) => ReturnType<StoreDefinition>;

export { defineAppStore, defineAppStoreWithOut, defineAuthStore, defineAuthStoreWithOut, defineLocale, defineLocaleStore, defineLocaleStoreWithOut, getUiFrameworkLocaleMap, initAppStore, initAuthStore, updateCurrentLocale };
