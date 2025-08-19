/**
 * 向量
 */
interface IVector {
  x: number;
  y: number;
}

/**
 * 矩阵
 * a c e
 * b d f
 * 0 0 1
 */
type IMatrix = [
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number
];

/**
 * 矩阵变换
 * @param vector 向量
 * @param matrix 矩阵
 * @returns 变换后的向量
 */
export function transform(
  { x, y }: IVector,
  [a, b, c, d, e, f]: IMatrix
): IVector {
  return {
    x: x * a + y * c + e,
    y: x * b + y * d + f,
  };
}

/**
 * 旋转
 * @param x
 * @param y
 * @param radian 旋转角度
 * @param cx 旋转中心点x
 * @param cy 旋转中心点y
 * @returns 变换后的向量
 */
export function transformRotate(
  x: number,
  y: number,
  radian: number,
  cx: number,
  cy: number
): [number, number] {
  return [
    (x - cx) * Math.cos(radian) - (y - cy) * Math.sin(radian) + cx,
    (x - cx) * Math.sin(radian) + (y - cy) * Math.cos(radian) + cy,
  ];
}
