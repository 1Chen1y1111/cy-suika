export const noop = () => {
  // do nothing
};

/**
 * 生成唯一 ID
 */
export const genId = (() => {
  let id = 0;
  return () => {
    return id++;
  };
})();

type IObject = Record<string | symbol, any>;

/**
 * 浅比较
 * @param a 对象 a
 * @param b 对象 b
 * @returns 是否相等
 * @example
 * shallowCompare({ a: 1, b: 2 }, { a: 1, b: 2 }) // true
 * shallowCompare({ a: 1, b: 2 }, { a: 1, b: 3 }) // false
 */
export const shallowCompare = (a: IObject, b: IObject) => {
  for (const i in a) if (!(i in b)) return true;
  for (const i in b) if (a[i] !== b[i]) return true;
  return false;
};

/**
 * 找出离 value 最近的 segment 的倍数值
 * @param value 值
 * @param segment 段
 * @returns 最近的倍数值
 * @example
 * getClosestVal(10.5, 1) // 10
 * getClosestVal(10.5, 0.5) // 10.5
 * getClosestVal(10.5, 0.1) // 10.5
 */
export const getClosestVal = (value: number, segment: number) => {
  const n = Math.floor(value / segment);
  const left = segment * n;
  const right = segment * (n + 1);
  return value - left <= right - value ? left : right;
};

/**
 * 保留小数
 * @param n 数字
 * @param digit 小数位数
 * @returns 保留小数后的数字
 * @example
 * ceil(10.5, 1) // 10.5
 * ceil(10.5, 2) // 10.5
 * ceil(10.5, 3) // 10.5
 */
export const ceil = (n: number, digit = 2) => {
  return Number(n.toFixed(digit));
};

/**
 * viewport 坐标转 scene 坐标
 * @param x 水平坐标
 * @param y 垂直坐标
 * @param zoom 缩放比例
 * @param scrollX 水平滚动位置
 * @param scrollY 垂直滚动位置
 * @param round 是否四舍五入
 * @returns scene 坐标对象
 * @example
 * viewportCoordsToSceneUtil(100, 100, 2, 50, 50) // { x: 100, y: 100 }
 */
export const viewportCoordsToSceneUtil = (
  x: number,
  y: number,
  zoom: number,
  scrollX: number,
  scrollY: number,
  round = false,
) => {
  let newX = scrollX + x / zoom;
  let newY = scrollY + y / zoom;

  if (round) {
    newX = Math.round(newX);
    newY = Math.round(newY);
  }

  return {
    x: newX,
    y: newY,
  };
};

/**
 * scene 坐标转 viewport 坐标
 * @param x 水平坐标
 * @param y 垂直坐标
 * @param zoom 缩放比例
 * @param scrollX 水平滚动位置
 * @param scrollY 垂直滚动位置
 * @returns viewport 坐标对象
 * @example
 * sceneCoordsToViewportUtil(100, 100, 2, 50, 50) // { x: 100, y: 100 }
 */
export const sceneCoordsToViewportUtil = (
  x: number,
  y: number,
  zoom: number,
  scrollX: number,
  scrollY: number,
) => {
  return {
    x: (x - scrollX) * zoom,
    y: (y - scrollY) * zoom,
  };
};

/**
 * Canvas 中绘制，必须为 x.5 才能绘制一列单独像素，
 * 否则会因为抗锯齿，绘制两列像素，且一个为半透明，导致一种模糊的效果
 *
 * 这个方法会得到值最接近的 x.5 值。
 * @param n 数字
 * @returns 最接近的 x.5 值
 */
export const nearestPixelVal = (n: number) => {
  const left = Math.floor(n);
  const right = Math.ceil(n);
  return (n - left < right - n ? left : right) + 0.5;
};

/**
 * 两个数组是否 “相同”，当作集合一样来对比，元素相同即可。
 * （数组中不会出现相同元素）
 */
export const isSameArray = (a1: unknown[], a2: unknown[]) => {
  if (a1.length !== a2.length) return false;
  const map = new Map<unknown, true>();
  for (let i = 0, len = a1.length; i < len; i++) {
    map.set(a1[i], true);
  }
  for (let i = 0, len = a2.length; i < len; i++) {
    if (!map.get(a2[i])) {
      return false;
    }
  }
  return true;
};
