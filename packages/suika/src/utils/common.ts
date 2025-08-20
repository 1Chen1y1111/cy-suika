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
