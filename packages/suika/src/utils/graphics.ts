import type { IBox, ICircle, IPoint, IRect } from '../types';
import { transformRotate } from './transform';

/**
 * 矩形是否相交
 * @param rect1 矩形 1
 * @param rect2 矩形 2
 * @returns 是否相交
 * @example
 * isRectIntersect({ x: 0, y: 0, width: 100, height: 100 }, { x: 50, y: 50, width: 100, height: 100 }) // true
 * isRectIntersect({ x: 0, y: 0, width: 100, height: 100 }, { x: 150, y: 50, width: 100, height: 100 }) // false
 */
export function isRectIntersect(rect1: IRect, rect2: IRect) {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}

/**
 * 根据两个坐标点确定一个矩形
 * @param point1 点 1
 * @param point2 点 2
 * @returns 矩形
 * @example
 * getRectByTwoCoord({ x: 0, y: 0 }, { x: 100, y: 100 }) // { x: 0, y: 0, width: 100, height: 100 }
 */
export function getRectByTwoCoord(point1: IPoint, point2: IPoint): IRect {
  return {
    x: Math.min(point1.x, point2.x),
    y: Math.min(point1.y, point2.y),
    width: Math.abs(point1.x - point2.x),
    height: Math.abs(point1.y - point2.y),
  };
}

/**
 * 标准化矩形
 * @param rect 矩形
 * @returns 标准化后的矩形
 * @example
 * normalizeRect({ x: 0, y: 0, width: 100, height: 100 }) // { x: 0, y: 0, width: 100, height: 100 }
 * normalizeRect({ x: 100, y: 100, width: -100, height: -100 }) // { x: 0, y: 0, width: 100, height: 100 }
 */
export const normalizeRect = ({ x, y, width, height }: IRect): IRect => {
  const x2 = x + width;
  const y2 = y + height;
  return getRectByTwoCoord({ x, y }, { x: x2, y: y2 });
};

/**
 * 标准化角度
 * @param angle 角度
 * @returns 标准化后的角度
 * @example
 * normalizeAngle(Math.PI * 2) // 0
 * normalizeAngle(Math.PI * 3) // Math.PI
 * normalizeAngle(Math.PI * 4) // 0
 * normalizeAngle(Math.PI * 5) // Math.PI
 */
const PI_DOUBLE = 2 * Math.PI;
export const normalizeAngle = (angle: number) => {
  if (angle >= PI_DOUBLE) {
    return angle % PI_DOUBLE;
  }
  return angle;
};

/**
 * 求多个矩形组成的包围盒
 * @param rects 矩形数组
 * @returns 包围盒
 * @example
 * getRectsBBox({ x: 0, y: 0, width: 100, height: 100 }, { x: 50, y: 50, width: 100, height: 100 }) // { x: 0, y: 0, width: 100, height: 100 }
 */
export function getRectsBBox(...rects: IRect[]): IBox {
  if (rects.length === 0) {
    throw new Error('矩形数量不能为 0');
  }
  const first = rects[0];
  let x = first.x;
  let y = first.y;
  let x2 = x + first.width;
  let y2 = y + first.height;
  for (let i = 1, len = rects.length; i < len; i++) {
    const rect = rects[i];
    if (rect.x < x) {
      x = rect.x;
    }
    if (rect.y < y) {
      y = rect.y;
    }
    const _x2 = rect.x + rect.width;
    if (_x2 > x2) {
      x2 = _x2;
    }
    const _y2 = rect.y + rect.height;
    if (_y2 > y2) {
      y2 = _y2;
    }
  }
  return {
    x,
    y,
    width: x2 - x,
    height: y2 - y,
  };
}

/**
 * 点是否在矩形中
 * @param point 点
 * @param rect 矩形
 * @returns 是否在矩形中
 * @example
 * isPointInRect({ x: 50, y: 50 }, { x: 0, y: 0, width: 100, height: 100 }) // true
 * isPointInRect({ x: 150, y: 50 }, { x: 0, y: 0, width: 100, height: 100 }) // false
 */
export function isPointInRect(point: IPoint, rect: IRect) {
  return (
    point.x >= rect.x &&
    point.y >= rect.y &&
    point.x <= rect.x + rect.width &&
    point.y <= rect.y + rect.height
  );
}

/**
 * 点是否在圆形中
 * @param point 点
 * @param circle 圆形
 * @returns 是否在圆形中
 * @example
 * isPointInCircle({ x: 50, y: 50 }, { x: 100, y: 100, radius: 50 }) // true
 * isPointInCircle({ x: 150, y: 50 }, { x: 100, y: 100, radius: 50 }) // false
 */
export function isPointInCircle(point: IPoint, circle: ICircle) {
  const dx = point.x - circle.x;
  const dy = point.y - circle.y;
  // 计算点到圆心的距离的平方
  const dSquare = dx * dx + dy * dy;
  // 判断点到圆心的距离的平方是否小于等于圆的半径的平方
  return dSquare <= circle.radius * circle.radius;
}

/**
 * 矩形 1 是否包含矩形 2
 * @param rect1 矩形 1
 * @param rect2 矩形 2
 * @returns 是否包含
 * @example
 * isRectContain({ x: 0, y: 0, width: 100, height: 100 }, { x: 50, y: 50, width: 100, height: 100 }) // true
 * isRectContain({ x: 0, y: 0, width: 100, height: 100 }, { x: 150, y: 50, width: 100, height: 100 }) // false
 */
export function isRectContain(rect1: IRect, rect2: IRect) {
  return (
    rect1.x <= rect2.x &&
    rect1.y <= rect2.y &&
    rect1.x + rect1.width >= rect2.x + rect2.width &&
    rect1.y + rect1.height >= rect2.y + rect2.height
  );
}

/**
 * 获取矩形中心点
 * @param rect 矩形
 * @returns 中心点
 * @example
 * getRectCenterPoint({ x: 0, y: 0, width: 100, height: 100 }) // [50, 50]
 */
export function getRectCenterPoint({
  x,
  y,
  width,
  height,
}: IRect): [cx: number, cy: number] {
  return [x + width / 2, y + height / 2];
}

/**
 * 求向量到右侧轴(x正半轴)的夹角
 * 范围在 [0, Math.PI * 2)
 * @param cx 中心点 x
 * @param cy 中心点 y
 * @param x 点 x
 * @param y 点 y
 * @returns 夹角
 * @example
 * calcVectorRadian(0, 0, 100, 100) // 0
 * calcVectorRadian(0, 0, 0, 100) // Math.PI / 2
 * calcVectorRadian(0, 0, -100, 100) // Math.PI
 * calcVectorRadian(0, 0, -100, -100) // Math.PI * 3 / 2
 */
export function calcVectorRadian(cx: number, cy: number, x: number, y: number) {
  const a = [x - cx, y - cy];
  const b = [0, -1];

  // 向量点积
  const dotProduct = a[0] * b[0] + a[1] * b[1];
  // 向量模长
  const d =
    Math.sqrt(a[0] * a[0] + a[1] * a[1]) * Math.sqrt(b[0] * b[0] + b[1] * b[1]);
  // 反余弦值与夹角
  let radian = Math.acos(dotProduct / d);

  // 如果 x 小于 cx，说明在 x 轴的左侧，则夹角为 2π - 反余弦值
  if (x < cx) {
    radian = Math.PI * 2 - radian;
  }

  return radian;
}

/**
 * 弧度转角度
 * @param radian 弧度
 * @returns 角度
 * @example
 * radian2Degree(0) // 0
 * radian2Degree(Math.PI / 2) // 90
 * radian2Degree(Math.PI) // 180
 * radian2Degree(Math.PI * 3 / 2) // 270
 */
export function radian2Degree(radian: number) {
  return (radian * 180) / Math.PI;
}

/**
 * 获取矩形绝对坐标
 * @param rect 矩形
 * @returns 绝对坐标
 * @example
 * getAbsoluteCoords({ x: 0, y: 0, width: 100, height: 100 }) // [0, 0, 100, 100, 50, 50]
 */
export function getAbsoluteCoords(
  rect: IRect,
): [x: number, y: number, x2: number, y2: number, cx: number, cy: number] {
  return [
    rect.x,
    rect.y,
    rect.x + rect.width,
    rect.y + rect.height,
    rect.x + rect.width / 2,
    rect.y + rect.height / 2,
  ];
}

/**
 * 将数组转换为点
 * @param arr 数组
 * @returns 点
 * @example
 * arr2point([100, 100]) // { x: 100, y: 100 }
 */
export function arr2point([x, y]: number[]): IPoint {
  return { x, y };
}

/**
 * 计算一个形状左上角的坐标，考虑旋转
 */
export function getElementRotatedXY(element: {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
}) {
  const [cx, cy] = getRectCenterPoint(element);
  return transformRotate(element.x, element.y, element.rotation || 0, cx, cy);
}
