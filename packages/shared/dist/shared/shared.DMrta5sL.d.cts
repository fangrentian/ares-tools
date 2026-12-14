/**
 * author: ares wei
 * date: 2022/11/24 12:51
 * title: x-data-spreadsheet Finder
 */
declare class XDataSpreadsheetFinder {
    sheet: any;
    _rows: any;
    data: any;
    horizontalScrollbar: any;
    verticalScrollbar: any;
    selector: any;
    trigger: any;
    result: any[];
    index: number;
    constructor(sheet: any);
    find(value: any): void;
    toTargetCell(): void;
    prev(): void;
    next(): void;
    reset(): void;
}

export { XDataSpreadsheetFinder as X };
