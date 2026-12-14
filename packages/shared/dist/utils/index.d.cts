import dayjs from 'dayjs';
import { ClassValue } from 'clsx';
import * as vue_types_dist_shared_vue_types_d8e57a80 from 'vue-types/dist/shared/vue-types.d8e57a80';
import { VueTypesInterface, VueTypeValidableDef } from 'vue-types';
import * as vue from 'vue';
import { CSSProperties, Slots } from 'vue';
export { X as XDataSpreadsheetFinder } from '../shared/shared.DMrta5sL.cjs';

type RGB = {
    r: number;
    g: number;
    b: number;
};
/**
 * @author: ares
 * @date: 2025/2/18 下午3:41
 * @description: 判断是否 十六进制颜色值. 输入形式可为 #fff000 #f00
 * @param color
 */
declare function isHexColor(color: string): boolean;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:41
 * @description: RGB 颜色值转换为 十六进制颜色值. r, g, 和 b 需要在 [0, 255] 范围内
 * @param r
 * @param g
 * @param b
 */
declare function rgbToHex(r: number, g: number, b: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:43
 * @description: 十六进制颜色值转换为rgb颜色值
 * @param hex
 * @param opacity
 */
declare function hexToRGB(hex: string, opacity?: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:45
 * @description: 颜色是否是深色
 * @param color
 */
declare function colorIsDark(color: string): boolean;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:45
 * @description: 颜色变暗
 * @param color
 * @param amount
 */
declare function darken(color: string, amount: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:46
 * @description: 颜色变亮
 * @param color
 * @param amount
 */
declare function lighten(color: string, amount: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:55
 * @description: 将传递的百分比与十六进制颜色的 R、G 或 B 相加
 * @param {string} color The color to change
 * @param {number} amount The amount to change the color by
 */
declare function addLight(color: string, amount: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:57
 * @description: 计算 RGB 颜色的明亮度
 * @param r
 * @param g
 * @param b
 */
declare function luminance(r: number, g: number, b: number): number;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:59
 * @description: 计算两种 RGB 颜色之间的对比度
 * @param {string} rgb1 rgb color 1
 * @param {string} rgb2 rgb color 2
 */
declare function contrast(rgb1: string[], rgb2: number[]): number;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:59
 * @description: 根据指定颜色的对比度确定最佳文本颜色（黑色或白色）
 * @param hexColor
 */
declare function calculateBestTextColor(hexColor: string): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午4:01
 * @description: 将指示的百分比减去十六进制颜色的 R、G 或 B
 * @param {string} color The color to change
 * @param {number} amount The amount to change the color by
 * @returns {string} The processed part of the color
 */
declare function subtractLight(color: string, amount: number): string;
/**
 * @author: ares
 * @date: 2025/2/18 下午3:52
 * @description: 混合两种颜色
 * @param {string} color1 - The first color, should be a 6-digit hexadecimal color code starting with `#`.
 * @param {string} color2 - The second color, should be a 6-digit hexadecimal color code starting with `#`.
 * @param {number} [weight=0.5] - The weight of color1 in the mix, should be a number between 0 and 1, where 0 represents 100% of color2, and 1 represents 100% of color1.
 * @returns {string} The mixed color, a 6-digit hexadecimal color code starting with `#`.
 */
declare function mixTwoColors(color1: string, color2: string, weight?: number): string;
/**
 * @author: ares
 * @date: 2024/10/28 上午9:12
 * @description: 随机生成十六进制颜色
 * @param count
 * @param alpha
 * @returns {Recordable}
 */
declare function randomGenColor(count?: number, alpha?: number): {
    colorHex: string[];
    colorRgb: RGB[];
    colorRgba: string[];
};
/**
 * @author: ares
 * @date: 2024/10/28 上午9:42
 * @description: 渲染随机线性渐变
 * @param dom
 * @param angleConfig
 * @param colors
 * @returns {string}
 */
declare function renderRandomLinearGradient(dom: HTMLElement | null, angleConfig?: string, colors?: string): string;
/**
 * @author: ares
 * @date: 2024/10/28 上午9:42
 * @description: 随机渲染镜像渐变
 * @param dom
 * @param config
 * @param colors
 * @returns {string}
 */
declare function renderRandomRadialGradient(dom: HTMLElement | null, config?: string, colors?: string): string;
/**
 * @author: ares
 * @date: 2024/10/28 上午10:29
 * @description: 随机渲染渐变
 * @param dom
 * @param linearConfig
 * @param radialConfig
 * @param colors
 * @returns {string}
 */
declare function renderRandomGradient(dom: HTMLElement | null, linearConfig?: string, radialConfig?: string, colors?: string): string;

type ImageAcceptSizeType = {
    minWidth: number;
    minHeight: number;
    maxWidth: number;
    maxHeight: number;
};
/**
 * @author: ares
 * @date: 2019/12/6 16:11
 * @description: 验证上传文件格式和大小
 * @param {File}file   上传的文件
 * @param {array}acceptMimes   支持的文件类型数组, 例: ['image/jpeg'],传入空数组[]表示接受所有格式
 * @param {number}size   接受的文件大小,以MB计算
 * @returns {*}
 */
declare function acceptMimesAndSizeValidator(file: File, acceptMimes: string[], size: number): {
    valid: boolean;
    message: null | string;
};
/**
 * @author: ares
 * @date: 2019/12/11 12:56
 * @description: 验证上传图片尺寸
 * @param {File}file  上传的图片
 * @param {object}acceptMeasure 接受的图片尺寸配置
 * @param {boolean}equal  是否是全等验证
 * @returns {Promise}
 */
declare function imageMeasureValidator(file: File, acceptMeasure: ImageAcceptSizeType, equal: boolean): Promise<{
    valid: boolean;
    message: null | string;
    data?: {
        img: HTMLImageElement;
        url: string;
    };
}>;
/**
 * @author: ares
 * @date: 2024/10/11 上午11:12
 * @description: 生成随机字符串
 * @returns {string}
 */
declare function toAnyString(): string;
/**
 * @author: ares
 * @date: 2024/10/11 上午11:12
 * @description: 把对象转为formData
 * @param {Recordable}obj
 * @returns {FormData}
 */
declare function objToFormData(obj: Recordable): FormData;
/**
 * @author: ares
 * @date: 2023/3/16 12:09
 * @description: 从列表中选取一项
 * @param {array}list
 * @returns {*}
 */
declare function pickOneFromList(list: any[]): any;
/**
 * @author: ares
 * @date: 2023/3/16 12:08
 * @description: 从列表中选取几项
 * @param {array}list
 * @param {number}startIdx
 * @param {number}end
 * @param {number}max
 * @returns {*[]}
 */
declare function pickSomeFromList(list: any[], startIdx: number, end: number | null, max?: number): any[];
/**
 * @author: ares
 * @date: 2025/1/7 上午9:32
 * @description: 比较两个数组的差异, 返回新数组相对原数组新增和缺失了哪些项
 * @param oldList
 * @param newList
 * @param idField
 */
declare function compareDifferenceForArray(oldList: any[], newList: any[], idField: string): {
    additional: any[];
    missing: any[];
};
/**
 * @author: ares
 * @date: 2025/1/9 下午5:18
 * @description: 根据提供的字符生成验证码图片dataUrl
 * @param code
 * @param width
 * @param height
 */
declare function generateCaptcha(code?: string, width?: number, height?: number): string;
/**
 * @author: ares
 * @date: 2023年11月1日, 0001 上午 08:32:25
 * @description: 获取远程实际地址
 * @param {string}fileUrl  本地文件路径
 * @param {string}host
 * @returns {{drive: *, url: string}}
 */
declare function parseFileUrl(fileUrl: string, host: string): {
    fileId: string;
    fileName: string;
    name: string;
    ext: string;
    url: string;
};
/**
 * @author: ares
 * @date: 2023年11月1日, 0001 上午 08:32:25
 * @description: 获取远程实际地址
 * @param {string}fileUrl  本地文件路径
 * @param {string}host
 * @returns {{drive: *, url: string}}
 */
declare function parseFileUrlForLinux(fileUrl: string, host: string): {
    fileId: string;
    fileName: string;
    name: string;
    ext: string;
    url: string;
};
/**
 * @author: ares
 * @date: 2023年11月1日, 0001 上午 08:32:25
 * @description: 获取远程实际地址
 * @param {string}url  本地文件路径
 * @param {string}host
 * @returns {{drive: *, url: string}}
 */
declare function parseFileUrlForWindow(url: string, host: string): {
    drive: string;
    fileId: string;
    fileName: string;
    name: string;
    ext: string;
    url: string;
};
/**
 * @author: ares
 * @date: 2025/2/18 上午8:39
 * @description: 适配列表中的label和value字段
 * @param {array} list
 * @param {string} labelField
 * @param {string} valueField
 * @param {string} labelProperty
 * @param {string} valueProperty
 * @param enhancedFn
 */
declare function fitFieldLabelAndValue(list: Recordable[], labelField: string, valueField: string, labelProperty?: string, valueProperty?: string, enhancedFn?: Fn): void;
/**
 * @author: ares
 * @date: 2023/3/16 9:34
 * @description: 并行执行异步方法
 * @param {array}fns
 * @returns {Promise<unknown[]>}
 */
declare function parallelExecuteFns(fns: any): Promise<any[]>;
/**
 * @author: ares
 * @date: 2023/3/16 9:34
 * @description: 并行执行固定的异步方法
 * @param {array}fns
 * @returns {Promise<{[p: string]: PromiseSettledResult<*>, [p: number]: PromiseSettledResult<*>, [p: symbol]: PromiseSettledResult<*>}>}
 */
declare function parallelExecuteSettledFns(fns: any): any;
/**
 * @author: ares
 * @date: 2023/3/16 10:15
 * @description: 串行执行异步方法
 * @param fns
 * @returns {Promise<*[]>|*}
 */
declare function serialExecuteFns(fns: any): any;
/**
 * @author: ares
 * @date: 2023/3/16 9:52
 * @description: 以reduce方式串行执行异步方法
 * @param {array}fns
 * @returns {*}
 */
declare function serialExecuteReduceFns(fns: any): any;
/**
 * @author: ares
 * @date: 2020/6/16 12:02
 * @description: 获取笛卡尔积
 * @param {array}array   二维数组
 * @returns {*}
 */
declare function getCartesianProduct(array: any): any[];
/**
 * @author: ares
 * @date: 2021/6/4 10:20
 * @description: base64转Blob
 * @param {string}base64DataUrl
 * @returns {*}
 */
declare function base64DataUrlToBlob(base64DataUrl: any): Blob;
/**
 * @author: ares
 * @date: 2026/3/18 下午1:19
 * @description:  base64Str - Base64 编码的字符串（支持中文）
 * @param base64Str
 */
declare function base64Decode(base64Str: any): string;
/**
 * @author: ares
 * @date: 2021/6/4 10:19
 * @description: Blob转file
 * @param {object}blobData
 * @param {string}fileName
 * @returns {*}
 */
declare function blobToFile(blobData: any, fileName: any): File;
/**
 * @author: ares
 * @date: 2021/8/20 11:31
 * @description: 数值千分位格式化
 * @param {number}num
 */
declare function thousandsFormat(num: any): string;
/**
 * @author: ares
 * @date: 2025/7/18 下午4:32
 * @description: byte转mb
 * @param bytes
 * @param fixed
 */
declare function byteToMB(bytes: number, fixed?: number): number;
/**
 * @author: ares
 * @date: 2025/7/18 下午4:34
 * @description: mb转byte
 * @param mb
 */
declare function mbToByte(mb: number): number;
/**
 * @author: ares
 * @date: 2025/12/9 上午9:01
 * @description: 小数转为百分数
 * @param decimal
 * @param fractionDigits
 * @param round
 */
declare function toPercentage(decimal: number, fractionDigits?: number, round?: boolean): number;
/**
 * @author: ares
 * @date: 2022/7/2 9:11
 * @description: 对象类型的数组按对象某个字段简单排序
 * @param {array}list  待排序的对象数组
 * @param {string}sortField   用以排序的字段
 * @param {boolean}reverse    是否反向排序
 * @returns {*}
 */
declare function simpleObjectArraySort(list: any, sortField: any, reverse?: boolean): any;
/**
 * @author: ares
 * @date: 2022/12/6 15:36
 * @description: 翻转数组或对象的某个boolean类型字段
 * @param {array|object}target
 * @param {string}filed
 * @param {boolean}status
 */
declare function toggleBooleanFiled(target: any, filed: any, status: any): any;
/**
 * @author: ares
 * @date: 2023/3/15 15:38
 * @description: 前置填充
 * @param {string}fillSymbol  填充的特征符号
 * @param {string}target  填充前的数据
 * @param {number}length  填充后的数据长度
 * @returns {string}
 */
declare function prefixFill(fillSymbol: any, target: any, length: any): any;
/**
 * @author: ares
 * @date: 2023/7/18 16:27
 * @description: 从对象中获取有可能嵌套的深层值
 * @param {object}obj
 * @param {string}key
 * @returns {null|*}
 */
declare function getDeepValueFormObject(obj: any, key: any): any;
/**
 * @author: ares
 * @date: 2025/3/7 下午9:45
 * @description: 根据设计稿计算合适的字体像素, echarts中响应式字体会用到
 * @param target
 * @param designWidth
 * @returns {number}
 */
declare function getFontSizeByDesignWidth(target: number, designWidth?: number): number;
/**
 * @author: ares
 * @date: 2026/9/4 11:07
 * @description: 比较版本
 * @param v1
 * @param v2
 * @returns {number}
 */
declare function compareVersion(v1: string, v2: string): number;
/**
 * @author: ares
 * @date: 2026/9/15 10:45
 * @description: 使用 Haversine 公式计算地球表面两点间的球面距离（单位：米）
 * @param lat1
 * @param lng1
 * @param lat2
 * @param lng2
 * @returns {number}
 */
declare function calculateDistanceOnEarthSurface(lat1: number, lng1: number, lat2: number, lng2: number): number;

/**
 * @file 基于 Web Crypto API 的 AES-ECB 加解密工具
 * @author ares
 * @date 2021/1/7 10:14
 * @description 提供与 crypto-js 兼容的 OpenSSL 格式加解密实现
 */
/**
 * 自定义加密错误类，用于区分加密相关异常
 */
declare class CryptoError extends Error {
    constructor(message: string);
}
/**
 * AES-ECB 加密函数
 * 输出格式与 OpenSSL 兼容：Base64(Salted__ + salt + ciphertext)
 * @param data - 待加密数据（支持任意类型，对象会自动序列化为 JSON）
 * @returns Base64 编码的密文
 * @throws CryptoError 当加密失败时
 *
 * @example
 * ```typescript
 * // 加密字符串
 * const encrypted = await encrypt('hello world')
 *
 * // 加密对象
 * const encrypted = await encrypt({ key: 'value' })
 * ```
 */
declare function encrypt(data: unknown): Promise<string>;
/**
 * AES-ECB 解密函数
 * 支持 OpenSSL 格式密文：Base64(Salted__ + salt + ciphertext)
 * @param ciphertext - Base64 编码的密文
 * @returns 解密后的明文字符串
 * @throws CryptoError 当解密失败或密文无效时
 *
 * @example
 * ```typescript
 * try {
 *   const decrypted = await decrypt(encrypted)
 * } catch (e) {
 *   if (e instanceof CryptoError) {
 *     console.error('解密失败:', e.message)
 *   }
 * }
 * ```
 */
declare function decrypt(ciphertext: string): Promise<string>;

/**
 * @author: ares
 * @date: 2024/8/19 下午2:00
 * @description: 日期时间格式化
 * @param date
 * @param format
 */
declare function dateTimeFormat(date?: dayjs.ConfigType, format?: string): string;
/**
 * @author: ares
 * @date: 2024/8/19 下午2:01
 * @description: 日期格式化
 * @param date
 * @param format
 */
declare function dateFormat(date?: dayjs.ConfigType, format?: string): string;
/**
 * @author: ares
 * @date: 2020/6/26 11:54
 * @description: 获取正确的开始结束时间,返回时间戳
 * @param {Date}date1
 * @param {Date}date2
 * @returns {{startTime: number, endTime: number}}
 */
declare function getRealTimeRange(date1: any, date2: any): {
    startTime: number;
    endTime: number;
};

interface ViewportOffsetResult {
    left: number;
    top: number;
    right: number;
    bottom: number;
    rightIncludeBody: number;
    bottomIncludeBody: number;
}
declare function hasClass(el: Element, cls: string): boolean;
declare function addClass(el: Element, cls: string): void;
declare function removeClass(el: Element, cls: string): void;
declare function getBoundingClientRect(element: Element): DOMRect | number;
/**
 * 获取当前元素的left、top偏移
 *   left：元素最左侧距离文档左侧的距离
 *   top:元素最顶端距离文档顶端的距离
 *   right:元素最右侧距离文档右侧的距离
 *   bottom：元素最底端距离文档底端的距离
 *   rightIncludeBody：元素最左侧距离文档右侧的距离
 *   bottomIncludeBody：元素最底端距离文档最底部的距离
 *
 * @description:
 */
declare function getViewportOffset(element: Element): ViewportOffsetResult;
declare const on: (element: HTMLElement | Document | Window, event: string, handler: EventListenerOrEventListenerObject) => void;
declare const off: (element: HTMLElement | Document | Window, event: string, handler: any) => void;
declare const once: (el: HTMLElement, event: string, fn: EventListener) => void;
declare const getStyle: (element: Element | any, styleName: string) => any;
declare function setStyle(element: Element | any, styleName: any, value: any): void;
declare const isScroll: (el: Element, vertical: any) => any;
declare const getScrollContainer: (el: Element, vertical?: any) => any;
declare const isInContainer: (el: Element, container: any) => boolean;
declare const setCssVar: (prop: string, val: any, dom?: HTMLElement) => void;
declare const getCssVar: (prop: string, dom?: HTMLElement) => string;

/**
 * @author: ares
 * @date: 2020/5/28 11:14
 * @description: element-ui 获取tree父节点数据
 * @param {object}node  当前节点
 * @returns {Array}
 */
declare function getElementTreeParentData(node: any): any[];
/**
 * @author: ares
 * @date: 2022/12/7 9:18
 * @description: 根据当前节点,获取tree中的父级链
 * @param {array}tree
 * @param {object}node
 * @param {string}filedName
 * @param {string}parentIdFiledName
 * @param {boolean}includeSelf
 * @returns {*[]}
 */
declare function getTreeParentData(tree: any, node: any, filedName?: string, parentIdFiledName?: string, includeSelf?: boolean): any[];
/**
 * @author: ares
 * @date: 2020/5/28 11:11
 * @description: element-ui 适配具有tree结构的数据到Cascader
 * @param {array}list   数据
 * @param {string}childrenFieldName    作为子数据的字段名
 * @returns {*}
 */
declare function elementCascaderLeafAdapter(list: any, childrenFieldName?: string): any[];
/**
 * @author: ares
 * @date: 2022/10/18 16:56
 * @description: element-ui table 筛选字段
 * @param {string}value
 * @param {object}row
 * @param {object}column
 * @returns {boolean}
 */
declare function tableFilterField(value: any, row: any, column: any): boolean;
/**
 * @author: ares
 * @date: 2022/6/23 15:34
 * @description: 从tree数据中剔除叶子节点
 * @param {array}list   数据
 * @param {string}childrenFieldName    作为子数据的字段名
 * @returns {*[]}
 */
declare function removeLeafNodeFromTreeData(list: any, childrenFieldName?: string): any[];
/**
 * @author: ares
 * @date: 2020/5/30 21:14
 * @description: 根据id获取Cascader数据中的链数据
 * @param {array}list   Cascader数据
 * @param {string}id    Cascader数据链中的一个id
 * @param {string}childrenFieldName   为子数据的字段名
 * @returns {*}
 */
declare function getCascaderChain(list: any, id: any, childrenFieldName?: string): any;
/**
 * @author: ares
 * @date: 2020/6/3 18:16
 * @description: 获取element tree 数据中的默认选中项的id集合   list中的checked为true标识选中
 * @param {array}list
 * @param {string}childrenName
 * @returns {Array}
 */
declare function getTreeDefaulChecked(list: any, childrenName?: string): any[];

declare function cn(...inputs: ClassValue[]): string;
type ObjectValues<T> = T[keyof T];

declare function is(val: unknown, type: string): boolean;
declare function isDef<T = unknown>(val?: T): val is T;
declare function isUnDef<T = unknown>(val?: T): val is T;
declare function isNull(val: unknown): val is null;
declare function isArray(val: any): boolean;
declare function isEmptyArray(val: any): boolean;
declare const isNonEmptyArray: (val: any) => boolean;
declare function isObject(val: any): boolean;
declare function isEmptyObject(val: any): boolean;
declare const isNonEmptyObject: (val: any) => boolean;
declare function isObjectOrArray(val: any): boolean;
declare function isNonObjectAndArray(val: any): boolean;
declare function isBoolean(val: any): boolean;
declare function isString(val: any): boolean;
declare function isNumber(val: any): boolean;
declare function isDate(val: any): boolean;
declare function isEnableConvertToDate(val: any): boolean;
declare function isFunction(val: any): boolean;
declare function isRegExp(val: any): boolean;
declare function isDefined(val: any): boolean;
declare function isUnDefined(val: any): boolean;
declare function isEmpty(val: any): boolean;
declare function isWindow(val: any): val is Window;
declare function isElement(val: any): val is Element;
declare const isServer: boolean;
declare const isClient: boolean;
declare function isUrl(path: string): boolean;
declare function isDark(): boolean;
declare function isImgPath(path: string): boolean;
declare function isEmptyVal(val: any): boolean;
declare const isWXEnv: () => boolean;
declare const isMobileEnv: () => boolean;
declare const isWechatDevTools: boolean;
declare const isIOS: () => boolean;
declare const isAndroid: () => boolean;
declare const isApp: () => boolean;
declare const isWebView: () => boolean;

type PropTypes = VueTypesInterface & {
    readonly style: VueTypeValidableDef<CSSProperties>;
};
declare const newPropTypes: PropTypes;
declare class propTypes extends newPropTypes {
    static get style(): VueTypeValidableDef<any, vue_types_dist_shared_vue_types_d8e57a80.b<any>>;
}

declare const phone: RegExp;
declare const phoneSimple: RegExp;
declare const iDCard_15: RegExp;
declare const iDCard_18: RegExp;
declare const url: RegExp;
declare const imageUrl: RegExp;
declare const email: RegExp;
declare const number: RegExp;
declare const validNumber: RegExp;
declare const startWithValidNumber: RegExp;
declare const thousands: RegExp;
declare const positive_integer: RegExp;
declare const hexColor: RegExp;
declare const english_mix_number: RegExp;
declare const nullable_english_mix_number: RegExp;

interface TreeHelperConfig {
    id: string;
    children: string;
    pid: string;
}
/**
 * @author: ares
 * @date: 2025/2/18 下午5:04
 * @description: list 转 tree
 * @param list
 * @param config
 */
declare function listToTree<T = any>(list: any[], config?: Partial<TreeHelperConfig>): T[];
/**
 * @author: ares
 * @date: 2025/2/18 下午5:04
 * @description: tree 转 list
 * @param tree
 * @param config
 */
declare function treeToList<T = any>(tree: any, config?: Partial<TreeHelperConfig>): T;
/**
 * @author: ares
 * @date: 2025/2/18 下午5:05
 * @description: 查询tree第一个符合条件的节点
 * @param tree
 * @param func
 * @param config
 */
declare function findNode<T = any>(tree: any, func: Fn, config?: Partial<TreeHelperConfig>): T | null;
/**
 * @author: ares
 * @date: 2025/2/18 下午5:06
 * @description: 查询tree所有符合条件的节点
 * @param tree
 * @param func
 * @param config
 */
declare function findNodeAll<T = any>(tree: any, func: Fn, config?: Partial<TreeHelperConfig>): T[];
/**
 * @author: ares
 * @date: 2025/2/18 下午5:07
 * @description: 查询tree第一个符合条件的路径
 * @param tree
 * @param func
 * @param config
 */
declare function findPath<T = any>(tree: any, func: Fn, config?: Partial<TreeHelperConfig>): T | T[] | null;
/**
 * @author: ares
 * @date: 2025/2/18 下午5:10
 * @description: 查询tree所有符合条件的路径
 * @param tree
 * @param func
 * @param config
 */
declare function findPathAll(tree: any, func: Fn, config?: Partial<TreeHelperConfig>): any[];
/**
 * @author: ares
 * @date: 2025/2/18 下午5:11
 * @description: 过滤器
 * @param tree
 * @param func
 * @param config
 */
declare function filter<T = any>(tree: T[], func: (n: T) => boolean, config?: Partial<TreeHelperConfig>): T[];
/**
 * @author: ares
 * @date: 2025/2/18 下午5:11
 * @description: tree forEach
 * @param tree
 * @param func
 * @param config
 */
declare function forEach<T = any>(tree: T[], func: (n: T) => any, config?: Partial<TreeHelperConfig>): void;
/**
 * @author: ares
 * @date: 2025/2/18 下午5:12
 * @description: tree map
 * @param treeData
 * @param opt
 */
declare function treeMap<T = any>(treeData: T[], opt: {
    children?: string;
    conversion: Fn;
}): T[];
/**
 * @author: ares
 * @date: 2025/2/18 下午5:12
 * @description: treeMapEach
 * @param data
 * @param children
 * @param conversion
 */
declare function treeMapEach(data: any, { children, conversion }: {
    children?: string;
    conversion: Fn;
}): any;
/**
 * @author: ares
 * @date: 2025/2/18 下午5:13
 * @description: 递归遍历树结构
 * @param treeDatas 树
 * @param callBack 回调
 * @param parentNode 父节点
 */
declare function eachTree(treeDatas: any[], callBack: Fn, parentNode?: {}): void;
/**
 * @author: ares
 * @date: 2022/6/24 23:17
 * @description: 将树结构数据转换为单条支链组成的二维数组
 * @param {array}tree
 * @param {string}childrenFieldName
 * @returns {*[]}
 */
declare function treeToSingleChainAs2dArray(tree: any, childrenFieldName?: string): any[];
/**
 * @author: ares
 * @date: 2022/6/24 23:50
 * @description: 根据某些字段过滤tree数据转换的二位数组
 * @param {array}SingleChainAs2dArray
 * @param {boolean}strictMatch
 * @param {string}idFieldName
 * @returns {*[]}
 */
declare function filterTreeToSingleChainAs2dArray(SingleChainAs2dArray: any, filterObj?: {}, strictMatch?: boolean, idFieldName?: string): any[];
/**
 * @author: ares
 * @date: 2020/5/28 14:01
 * @description: 根据父id生成tree数据
 * @param {array}list
 * @param {string|number}idFieldName
 * @param {string|number}parentIdFieldName
 * @param {string|number}childrenFieldName
 * @param {string|number}parentId
 * @returns {Array}
 */
declare function generateTreeData(list: any, idFieldName?: string, parentIdFieldName?: string, childrenFieldName?: string, parentId?: number): any[];
/**
 * @author: ares
 * @date: 2024/10/8 上午9:02
 * @description: 遍历tree
 * @param {array}tree
 * @param {string}childrenFieldName
 * @param {function}fun
 * @returns {*}
 */
declare function treeNodeEach(tree: any, fun: any, childrenFieldName?: string): any[];
/**
 * @author: ares
 * @date: 2024/8/9 下午2:08
 * @description: 将树支链上某个字段的值向上,向下扩散到每个节点
 * @param {array}treeList 树
 * @param {string}fieldName 操作字段
 */
declare function spreadFieldValueToTreeChain(treeList: any, fieldName: any): void;

declare const getVueSlot: (slots: Slots, slot?: string, data?: Recordable) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>[];

export { CryptoError, acceptMimesAndSizeValidator, addClass, addLight, base64DataUrlToBlob, base64Decode, blobToFile, byteToMB, calculateBestTextColor, calculateDistanceOnEarthSurface, cn, colorIsDark, compareDifferenceForArray, compareVersion, contrast, darken, dateFormat, dateTimeFormat, decrypt, eachTree, elementCascaderLeafAdapter, email, encrypt, english_mix_number, filter, filterTreeToSingleChainAs2dArray, findNode, findNodeAll, findPath, findPathAll, fitFieldLabelAndValue, forEach, generateCaptcha, generateTreeData, getBoundingClientRect, getCartesianProduct, getCascaderChain, getCssVar, getDeepValueFormObject, getElementTreeParentData, getFontSizeByDesignWidth, getRealTimeRange, getScrollContainer, getStyle, getTreeDefaulChecked, getTreeParentData, getViewportOffset, getVueSlot, hasClass, hexColor, hexToRGB, iDCard_15, iDCard_18, imageMeasureValidator, imageUrl, is, isAndroid, isApp, isArray, isBoolean, isClient, isDark, isDate, isDef, isDefined, isElement, isEmpty, isEmptyArray, isEmptyObject, isEmptyVal, isEnableConvertToDate, isFunction, isHexColor, isIOS, isImgPath, isInContainer, isMobileEnv, isNonEmptyArray, isNonEmptyObject, isNonObjectAndArray, isNull, isNumber, isObject, isObjectOrArray, isRegExp, isScroll, isServer, isString, isUnDef, isUnDefined, isUrl, isWXEnv, isWebView, isWechatDevTools, isWindow, lighten, listToTree, luminance, mbToByte, mixTwoColors, nullable_english_mix_number, number, objToFormData, off, on, once, parallelExecuteFns, parallelExecuteSettledFns, parseFileUrl, parseFileUrlForLinux, parseFileUrlForWindow, phone, phoneSimple, pickOneFromList, pickSomeFromList, positive_integer, prefixFill, propTypes, randomGenColor, removeClass, removeLeafNodeFromTreeData, renderRandomGradient, renderRandomLinearGradient, renderRandomRadialGradient, rgbToHex, serialExecuteFns, serialExecuteReduceFns, setCssVar, setStyle, simpleObjectArraySort, spreadFieldValueToTreeChain, startWithValidNumber, subtractLight, tableFilterField, thousands, thousandsFormat, toAnyString, toPercentage, toggleBooleanFiled, treeMap, treeMapEach, treeNodeEach, treeToList, treeToSingleChainAs2dArray, url, validNumber };
export type { ObjectValues, ViewportOffsetResult };
