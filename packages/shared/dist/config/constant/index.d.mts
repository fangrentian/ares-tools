declare const NAME_SPACE = "ares";
declare const TOKEN_KEY: string;
declare const LOGIN_PATH: string;
declare const NO_REDIRECT_WHITE_LIST: string[];
declare const NO_RESET_WHITE_LIST: string[];
declare const DEFAULT_FILTER_COLUMN: string[];
declare const ICON_PREFIX: string;
declare const DATE_TIME_FORMAT: string;
declare const DATE_FORMAT: string;
declare const MAX_NUMBER: number;
declare const COMMON_DIALOG_VIEW_TRANSITION_NAME = "common-dialog";
declare const STATUS_COLOR: Recordable;
declare const SWITCH_STATUS: {
    enable: {
        k: number;
        v: string;
        color: any;
    };
    disable: {
        k: number;
        v: string;
        color: any;
    };
    success: {
        k: number;
        v: string;
        color: any;
    };
    fail: {
        k: number;
        v: string;
        color: any;
    };
    pass: {
        k: number;
        v: string;
        color: any;
    };
    notPass: {
        k: number;
        v: string;
        color: any;
    };
    yes: {
        k: number;
        v: string;
        color: any;
    };
    no: {
        k: number;
        v: string;
        color: any;
    };
    run: {
        k: number;
        v: string;
        color: any;
    };
    stop: {
        k: number;
        v: string;
        color: any;
    };
};
declare const SEX: Recordable;
declare const WEEk: Recordable;
declare const INPUT_METHOD: Recordable;
declare const PERMISSION_TYPE: Recordable;

export { COMMON_DIALOG_VIEW_TRANSITION_NAME, DATE_FORMAT, DATE_TIME_FORMAT, DEFAULT_FILTER_COLUMN, ICON_PREFIX, INPUT_METHOD, LOGIN_PATH, MAX_NUMBER, NAME_SPACE, NO_REDIRECT_WHITE_LIST, NO_RESET_WHITE_LIST, PERMISSION_TYPE, SEX, STATUS_COLOR, SWITCH_STATUS, TOKEN_KEY, WEEk };
