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
 */
export const shallowCompare = (a: IObject, b: IObject) => {
  for (const i in a) if (!(i in b)) return true;
  for (const i in b) if (a[i] !== b[i]) return true;
  return false;
};
