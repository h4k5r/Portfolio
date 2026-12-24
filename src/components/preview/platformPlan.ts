/** Floor plan of the five-cluster platform, shared by the 2D and 3D views. */

export type Point = [number, number, number?];

export interface BoxSpec {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
}

/** Dev is drawn as a mirror image of prod across the infra cluster. */
export const mirrorBox = ({ x, y, w, d, h }: BoxSpec): BoxSpec => ({
  x: y,
  y: x,
  w: d,
  d: w,
  h,
});
export const mirrorPoint = ([x, y, z]: Point): Point => [y, x, z];

const row = (count: number, gap: number, box: BoxSpec): BoxSpec[] =>
  Array.from({ length: count }, (_, i) => ({ ...box, x: box.x + i * gap }));

export const INFRA_PLATE: BoxSpec = { x: 0, y: 0, w: 6, d: 5, h: 0 };
export const INFRA_NODES = [
  ...row(5, 1.12, { x: 0.35, y: 0.5, w: 0.85, d: 0.95, h: 1.1 }),
  ...row(3, 1.5, { x: 1.1, y: 2.2, w: 0.7, d: 0.7, h: 0.6 }),
  ...row(2, 2, { x: 1.2, y: 3.7, w: 1.4, d: 0.55, h: 0.2 }),
];

export const MAIN_PLATE: BoxSpec = { x: 0, y: 7, w: 5.2, d: 4.4, h: 0 };
export const MAIN_NODES = [
  ...row(3, 1.6, { x: 0.45, y: 7.4, w: 1.1, d: 1.1, h: 1.1 }),
  ...row(3, 1.6, { x: 0.65, y: 9.1, w: 0.7, d: 0.7, h: 0.6 }),
  ...row(2, 2.1, { x: 0.9, y: 10.4, w: 1.4, d: 0.5, h: 0.2 }),
];
export const BACKUP: BoxSpec = { x: 0.4, y: 13.4, w: 3, d: 3, h: 2 };
export const PROXY: BoxSpec = { x: 4.4, y: 13, w: 1.4, d: 3.6, h: 0.35 };

export const ENTRY: Point[] = [
  [9, 14.8],
  [5.8, 14.8],
];
export const TO_MAIN: Point[] = [
  [4.8, 13],
  [4.8, 11.4],
];
export const TO_BACKUP: Point[] = [
  [4.4, 14.8],
  [3.4, 14.8],
];
export const FROM_INFRA: Point[] = [
  [2.6, 5],
  [2.6, 7],
];
