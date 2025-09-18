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
  f: number,
];

/**
 * 矩阵变换
 * @param vector 向量
 * @param matrix 矩阵
 * @returns 变换后的向量
 * @example
 * transform({ x: 100, y: 100 }, [1, 0, 0, 1, 0, 0]) // { x: 100, y: 100 }
 * transform({ x: 100, y: 100 }, [0, 1, 1, 0, 0, 0]) // { x: 100, y: 200 }
 * transform({ x: 100, y: 100 }, [0, -1, 1, 0, 0, 0]) // { x: 100, y: 0 }
 * transform({ x: 100, y: 100 }, [0, 1, -1, 0, 0, 0]) // { x: 0, y: 100 }
 * transform({ x: 100, y: 100 }, [0, 1, 0, -1, 0, 0]) // { x: 100, y: 0 }
 * transform({ x: 100, y: 100 }, [0, 1, 0, 1, 0, 0]) // { x: 100, y: 200 }
 */
export function transform(
  { x, y }: IVector,
  [a, b, c, d, e, f]: IMatrix,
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
 * @example
 * transformRotate(100, 100, Math.PI / 4, 100, 100) // [100, 100]
 * transformRotate(100, 100, Math.PI / 2, 100, 100) // [0, 100]
 * transformRotate(100, 100, Math.PI, 100, 100) // [-100, 100]
 * transformRotate(100, 100, Math.PI * 3 / 2, 100, 100) // [0, -100]
 * transformRotate(100, 100, Math.PI * 2, 100, 100) // [100, 100]
 */
export function transformRotate(
  x: number,
  y: number,
  radian: number,
  cx: number,
  cy: number,
): [number, number] {
  return [
    (x - cx) * Math.cos(radian) - (y - cy) * Math.sin(radian) + cx,
    (x - cx) * Math.sin(radian) + (y - cy) * Math.cos(radian) + cy,
  ];
}
