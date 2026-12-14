import * as element_plus from 'element-plus';
import { TableV2Instance, FormItemRule, ElForm } from 'element-plus';
import * as vue from 'vue';
import { Ref, App } from 'vue';
import { I18nOptions, I18n } from 'vue-i18n';
import { StoreDefinition, Pinia } from 'pinia';
import { DialogOptions, FieldRule } from 'vant';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { Router, RouteLocationNormalizedGeneric, RouteLocationNormalizedLoadedGeneric } from 'vue-router';
export { useRoute, useRouter } from 'vue-router';
import { XDataSpreadsheetFinder } from '../utils/index.mjs';

declare const useElementPlusFullScreenLoading: (tFn?: Fn) => {
    startFullScreenLoading: (asyncFun: any, option?: {}, free?: boolean) => Promise<any>;
};

declare const useElementPlusMessageBox: (tFn?: Fn) => {
    confirmRemove: (message?: any, title?: any) => Promise<element_plus.MessageBoxData>;
    confirmModify: (message?: any, title?: any) => Promise<element_plus.MessageBoxData>;
    confirmCommon: (message?: any, title?: any) => Promise<element_plus.MessageBoxData>;
};

type PixelScrollOptions = {
    tableV2Ref: Ref<TableV2Instance | undefined, TableV2Instance | undefined>;
    length: Ref<number, number>;
    showRows: number;
    rowHeight: number;
    frequency?: number;
    enablePause?: boolean;
    pauseDuration?: number;
    name?: string;
};
declare const useElementPlusTableV2ScrollByPixels: (options: PixelScrollOptions) => {
    startScroll: () => void;
    stopScroll: () => void;
    pauseScroll: () => void;
    resumeScroll: () => void;
};

declare const useElementPlusTableV2ScrollByRows: (tableRef: Ref<TableV2Instance | undefined, TableV2Instance | undefined>, length: Ref<number, number>, frequency?: number, name?: string) => {
    currentRowIndex: Ref<number, number>;
    startScroll: () => void;
    stopScroll: () => void;
    pauseScroll: () => void;
    resumeScroll: () => void;
};

interface LengthRange$1 {
    min: number;
    max: number;
    message?: string;
}
declare const useElementPlusValidator: (tFn?: Fn) => {
    required: (message?: string) => FormItemRule;
    lengthRange: (options: LengthRange$1) => FormItemRule;
    notSpace: (message?: string) => FormItemRule;
    notSpecialCharacters: (message?: string) => FormItemRule;
    check: (message?: string) => FormItemRule;
    minlength: (min: number, message?: string) => FormItemRule;
    maxlength: (max: number, message?: string) => FormItemRule;
    isPhone: (message?: string) => FormItemRule;
    isEmail: (message?: string) => FormItemRule;
    isNumber: (message?: string) => FormItemRule;
    isEnglishMixNumber: (message?: string) => FormItemRule;
    isNullableEnglishMixNumber: (message?: string) => FormItemRule;
    requiredMultipleSelect: (message?: string) => FormItemRule;
    commaValidate: (message?: string) => FormItemRule;
    isIdCard: (message?: string) => FormItemRule;
    isSimpleIdCard: (message?: string) => FormItemRule;
    isPositiveNumber: () => FormItemRule;
    isPositiveInteger: () => FormItemRule;
    isNullablePositiveInteger: () => FormItemRule;
    isPositiveNumberPrecision: (precision?: number) => FormItemRule;
    isNullablePositiveNumberPrecision: (precision?: number) => FormItemRule;
    numberRange: (min?: number, max?: number) => FormItemRule;
    minNumber: (min?: number) => FormItemRule;
    maxNumber: (max?: number) => FormItemRule;
    equalNumericalTotal: (list: any[], valueField?: string, total?: number) => FormItemRule;
    gtNumericalTotal: (list: any[], valueField?: string, total?: number) => FormItemRule;
    gtOrEqualNumericalTotal: (list: any[], valueField?: string, total?: number) => FormItemRule;
    ltNumericalTotal: (list: any[], valueField?: string, total?: number) => FormItemRule;
    ltOrEqualNumericalTotal: (list: any[], valueField?: string, total?: number) => FormItemRule;
    notEqualToParent: (comparingValue: string | number) => FormItemRule;
};

type I18nGlobalTranslation = {
    (key: string): string;
    (key: string, locale: string): string;
    (key: string, locale: string, list: unknown[]): string;
    (key: string, locale: string, named: Record<string, unknown>): string;
    (key: string, list: unknown[]): string;
    (key: string, named: Record<string, unknown>): string;
};
declare let i18n: I18n;
/**
 * @author: ares
 * @date: 2026/8/17 13:49
 * @description: 设置i18n的全局语言环境
 * @param i18n
 * @param lang
 */
declare function setI18nGlobalLocale(i18n: I18n, lang: LocaleType): void;
/**
 * @author: ares
 * @date: 2026/8/17 13:51
 * @description: 动态加载多语言消息
 * @param i18n
 * @param lang
 * @param localePath
 */
declare function dynamicLoadLocaleMessages(i18n: I18n, lang: LocaleType, localePath: string): Promise<void>;
/**
 * @author: ares
 * @date: 2025/2/21 下午4:06
 * @description: 切换语言, 切换UI框架的语言并使自定义的语言生效, 建议切换后做刷新页面或刷新路由处理
 * @param lang  语言
 * @param localePath  加载新语言的文件路径
 * @param userLocaleStore  用户的多语言 store
 * @param onBeforeChangeLanguage  前置处理器
 * @param onAfterChangeLanguage   后置处理器
 */
declare const changeLocale: (lang: LocaleType, localePath: string, userLocaleStore?: ReturnType<StoreDefinition>, onBeforeChangeLanguage?: Fn, onAfterChangeLanguage?: Fn) => Promise<void>;
/**
 * @author: ares
 * @date: 2025/2/21 下午4:11
 * @description: 生成i18n配置
 * @param defaultLocal
 * @param userLocaleStore
 */
declare const createI18nOptions: (defaultLocal: any, userLocaleStore: ReturnType<StoreDefinition>) => Promise<I18nOptions>;
/**
 * @author: ares
 * @date: 2025/2/21 下午4:09
 * @description: 导出i8n的方法, 支持命名空间
 * @param namespace
 */
declare const useI18n: (namespace?: string) => {
    t: I18nGlobalTranslation;
};
/**
 * @author: ares
 * @date: 2025/2/21 下午4:10
 * @description: app装载i18n
 * @param app
 * @param defaultLocal
 * @param localeStore
 */
declare const useI18nForVue: (app: App<Element>, defaultLocal: any, localeStore: ReturnType<StoreDefinition>) => Promise<void>;

interface UseIntervalOptions {
    immediate?: boolean;
    frequency?: number;
    free?: boolean;
    name?: string;
}
declare const useInterval: (callback: Fn, immediate?: boolean | UseIntervalOptions, frequency?: number, free?: boolean, name?: string) => {
    clock: any;
    startInterval: () => void;
    stopInterval: () => void;
};

type VariablesType = {
    namespace: string;
    [key: string]: any;
};
declare const useLessDesign: (variables?: VariablesType) => {
    variables: VariablesType;
    getPrefixCls: (scope: string) => string;
};

declare const useLoadMore: () => {
    loading: vue.Ref<boolean, boolean>;
    finished: vue.Ref<boolean, boolean>;
    useScroll: (scrollEl: HTMLElement, distance: number, loadmore: Fn) => () => void;
};

declare const useMock: (modules: Recordable, ignoreList: string[]) => Promise<void>;

declare const useNProgress: () => {
    start: () => void;
    done: () => void;
};

declare const usePageLoading: (appStore?: ReturnType<StoreDefinition>) => {
    loadStart: () => void;
    loadDone: () => void;
};

declare const store: Pinia;
/**
 * @author: ares
 * @date: 2026/8/16 08:53
 * @description: vue配置pinia store
 * @param app Vue 应用实例
 * @param projectMark 项目标识
 * @returns Pinia 实例
 */
declare const usePiniaStoreForVue: (app: App<Element>, projectMark: string) => Pinia;

declare const useStartViewTransition: () => {
    startViewTransitionOpenDialog: (el: HTMLElement, dialogEl: any, fn: Fn, viewTransitionNameame?: string) => any;
    startViewTransitionCloseDialog: (dialogEl: any, fn: Fn) => any;
    startViewTransitionCommon: (el: HTMLElement, viewTransitionName: string, fn: Fn) => any;
    startViewTransition: (fn: Fn) => void;
};

declare const useTitle: (newTitle?: string, appStore?: ReturnType<StoreDefinition>, tFn?: Fn) => vue.Ref<any, any>;

declare const useVantDialogMessage: (tFn?: Fn) => {
    confirmDialog: (title: string, message: string, options?: DialogOptions) => any;
    confirmSubmitDialog: (title?: any, message?: any, options?: DialogOptions) => any;
    confirmRemoveDialog: (title?: any, message?: any, options?: DialogOptions) => any;
};

declare const useVantFFmpeg: (tFn?: Fn) => {
    initFFmpeg: () => Promise<FFmpeg>;
    convert: (file: File) => Promise<{
        fileData: File;
        blobURL: string;
        success: boolean;
    } | {
        success: boolean;
        fileData?: undefined;
        blobURL?: undefined;
    }>;
};

declare const useVantFullScreenLoading: (tFn?: Fn) => {
    startFullScreenLoading: (asyncFun: any, option?: {}, free?: boolean) => Promise<any>;
};

interface LengthRange {
    min?: number;
    max?: number;
    message?: string;
}
declare const useVantValidator: (tFn?: Fn) => {
    required: (message?: string) => FieldRule;
    lengthRange: (options?: LengthRange) => FieldRule;
    notSpace: (message?: string) => FieldRule;
    notSpecialCharacters: (message?: string) => FieldRule;
    check: (message?: string) => FieldRule;
    minlength: (min?: number, message?: string) => FieldRule;
    maxlength: (max?: number, message?: string) => FieldRule;
    isPhone: (message?: string) => FieldRule;
    isEmail: (message?: string) => FieldRule;
    isNumber: (message?: string) => FieldRule;
    isEnglishMixNumber: (message?: string) => FieldRule;
    isNullableEnglishMixNumber: (message?: string) => FieldRule;
    requiredMultipleSelect: (message?: string) => FieldRule;
    commaValidate: (message?: string) => FieldRule;
    isIdCard: (message?: string) => FieldRule;
    isSimpleIdCard: (message?: string) => FieldRule;
    isPositiveNumber: () => FieldRule;
    isPositiveInteger: () => FieldRule;
    isNullablePositiveInteger: () => FieldRule;
    isPositiveNumberPrecision: (precision?: number) => FieldRule;
    numberRange: (min?: number, max?: number) => FieldRule;
    minNumber: (min?: number) => FieldRule;
    maxNumber: (max?: number) => FieldRule;
    equalNumericalTotal: (list: any[], valueField?: string, total?: number) => FieldRule;
    gtNumericalTotal: (list: any[], valueField?: string, total?: number) => FieldRule;
    gtOrEqualNumericalTotal: (list: any[], valueField?: string, total?: number) => FieldRule;
    ltNumericalTotal: (list: any[], valueField?: string, total?: number) => FieldRule;
    ltOrEqualNumericalTotal: (list: any[], valueField?: string, total?: number) => FieldRule;
};

/**
 * Vite import.meta.glob 返回结果
 */
interface ViteGlobResult<T> {
    /** 根据 key 获取单个模块 */
    getModule: (key: string) => T | undefined;
    /** 获取模块名称映射 */
    getModuleNames: () => Record<string, T>;
    /** 获取模块路径列表 */
    getModulePaths: () => string[];
    /** 根据路径获取模块（支持模糊匹配） */
    findModule: (pathPattern: string | RegExp) => T | undefined;
    /** 执行所有模块方法（自动区分同步和异步） */
    executeModules: (...args: any[]) => Promise<Array<{
        path: string;
        result: any;
        isAsync: boolean;
        error?: any;
    }>>;
    /** 同步执行所有模块方法（仅支持同步函数） */
    executeModulesSync: (...args: any[]) => Array<{
        path: string;
        result: any;
        error?: any;
    }>;
}
/**
 * @author: ares
 * @date: 2026/8/21
 * @description: 处理Vite import.meta.glob 导入的模块对象
 * @param modules //使用 import.meta.glob 导入的模块对象
 * @returns 处理函数对象
 */
declare function useViteGlob<T = any>(modules: Recordable): ViteGlobResult<T>;

declare const constantRouterMap: AppRouteRecordRaw[];
declare const useGuarder: (router: Router, beforeGuarder: (to: RouteLocationNormalizedGeneric, from: RouteLocationNormalizedLoadedGeneric, start: Fn, loadStart: Fn) => void, appStore?: ReturnType<StoreDefinition>) => void;
declare const resetRouter: (router: Router) => void;
declare const defineVueRouter: (routes: AppRouteRecordRaw[], noResetWhiteList: string[]) => Router;
declare const useVueRouter: (app: App<Element>, router: Router) => Router;
declare const useHistoryState: (field: string) => any;

declare const useXDataSpreadsheet: (printEle: string, getSheetInfo: Fn, beforeAction: Nullable<Fn>, delayGetSheetInfo: boolean, filterFormRef: Nullable<ComponentRef<typeof ElForm>>) => {
    finder: XDataSpreadsheetFinder;
    handlerResetFilterForm: () => void;
    getOptions: (config: any) => any;
    getListOptions: (groupList?: any[], groupFieldName?: string) => any[];
    renderSheet: (options: any, appenddata: any, fields: any, extendFn: any) => void;
    renderSheets: (optionsList: any, appenddata: any, fields: any) => void;
    handlerToXlsx: (filename: any) => void;
    handlerFind: (searchKey: any) => void;
    handlerNextFind: () => void;
    handlerPrevFind: () => void;
    handlerPrint: () => void;
};

export { changeLocale, constantRouterMap, createI18nOptions, defineVueRouter, dynamicLoadLocaleMessages, i18n, resetRouter, setI18nGlobalLocale, store, useElementPlusFullScreenLoading, useElementPlusMessageBox, useElementPlusTableV2ScrollByPixels, useElementPlusTableV2ScrollByRows, useElementPlusValidator, useGuarder, useHistoryState, useI18n, useI18nForVue, useInterval, useLessDesign, useLoadMore, useMock, useNProgress, usePageLoading, usePiniaStoreForVue, useStartViewTransition, useTitle, useVantDialogMessage, useVantFFmpeg, useVantFullScreenLoading, useVantValidator, useViteGlob, useVueRouter, useXDataSpreadsheet };
export type { VariablesType, ViteGlobResult };
