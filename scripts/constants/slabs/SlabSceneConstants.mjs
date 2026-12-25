import { normalize } from '../../utils/slabs/SlabNumberUtility.mjs';

// One unit is about five inches. x runs right, y runs toward the reader, z is up.
export const UNIT = 100;
export const TURN = (31 * Math.PI) / 180;
export const TILT = (34 * Math.PI) / 180;
export const VIEW = { x: -550, y: -230, w: 1840, h: 1380 };
export const LIGHT = normalize([-0.62, 0.42, 0.72]);

export const FRONT = 8;
export const GROUND = { x0: -1.1, x1: 13.7, y0: -1.3, depth: 4.1 };
export const FORM = { length: 12, height: 1.1, thick: 0.32 };
export const BEAM = { x0: 0, x1: 1.7, depth: 1.45 };
export const FINISH_EDGE = 3.7;
export const POUR_EDGE = 6.1;

export const WOOD = { top: '#edc88f', face: '#d9a864', shade: '#a26f38', end: '#e2b577' };
