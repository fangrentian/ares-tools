declare class Circle {
    origin: {
        x: number;
        y: number;
    };
    position: {
        x: number;
        y: number;
    };
    color: string;
    speed: number;
    angle: number;
    context: CanvasRenderingContext2D;
    renderCount: number;
    constructor({ origin, speed, color, angle, context }: {
        origin: any;
        speed: any;
        color: any;
        angle: any;
        context: any;
    });
    draw(): void;
    move(): void;
}
declare class Boom {
    origin: {
        x: number;
        y: number;
    };
    context: any;
    circleCount: number;
    area: {
        width: number;
        height: number;
    };
    stop: boolean;
    circles: Circle[];
    constructor({ origin, context, circleCount, area }: {
        origin: any;
        context: any;
        circleCount?: number;
        area: any;
    });
    randomArray(range: any): any;
    randomColor(): string;
    randomRange(start: any, end: any): any;
    init(): void;
    move(): void;
    draw(): void;
}
declare class CursorSpecialEffects {
    computerCanvas: HTMLCanvasElement;
    renderCanvas: HTMLCanvasElement;
    computerContext: CanvasRenderingContext2D;
    renderContext: CanvasRenderingContext2D;
    globalWidth: number;
    globalHeight: number;
    booms: Boom[];
    running: boolean;
    constructor();
    handleMouseDown(e: any): void;
    handlePageHide(): void;
    init(): void;
    run(): boolean;
}
declare function useCursorSpecialEffects(): CursorSpecialEffects;

declare class FireworksEffects {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    cw: number;
    ch: number;
    hue: number;
    mx: number;
    my: number;
    limiterTotal: number;
    limiterNow: number;
    clock: Nullable<number>;
    constructor(canvasId?: string);
    run(): void;
    stop(): void;
    init(): void;
}
declare function useFireworksEffects(canvasId?: string): FireworksEffects;

declare function useMouseTail(canvasId?: string, width?: number, height?: number): void;

declare function useParticles(canvasId?: string): {
    init: () => void;
};

declare function useParticlesA(canvasId?: string): {
    init: () => void;
};

declare function useParticlesB(canvasId?: string, width?: number, height?: number): {
    init: () => void;
};

declare function useParticlesC(): {
    init: (id?: string) => void;
};

declare function useParticleVortex(canvasId?: string, width?: number, height?: number): {
    init: () => void;
};

declare function init$3(): void;
declare function useBubbleCursor(): {
    init: typeof init$3;
};

declare function init$2(): void;
declare function useEmojiCursor(): {
    init: typeof init$2;
};

declare function init$1(): void;
declare function useFairyDustCursor(): {
    init: typeof init$1;
};

declare function init(): void;
declare const useSnowflakeCursor: () => {
    init: typeof init;
};

export { useBubbleCursor, useCursorSpecialEffects, useEmojiCursor, useFairyDustCursor, useFireworksEffects, useMouseTail, useParticleVortex, useParticles, useParticlesA, useParticlesB, useParticlesC, useSnowflakeCursor };
