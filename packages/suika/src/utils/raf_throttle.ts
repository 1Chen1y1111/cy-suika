/**
 * 使用 requestAnimationFrame 实现的节流函数。限制每帧一次
 *
 * 工作方式：
 * - 在一个浏览器绘制帧内，同一被节流的函数只会执行一次；
 * - 多次触发只会合并到下一帧执行（丢弃中间多余触发），从而避免高频事件造成的开销；
 * - 通过 `cancel` 可取消尚未进入回调的那一次调度。
 *
 * 适用场景：
 * - 鼠标移动、窗口滚动、尺寸变化、拖拽等需要跟随渲染节奏的高频事件。
 *
 * @param callback 需要被节流并在下一帧执行的函数
 * @returns 带有 cancel 方法的节流函数
 */
const rafThrottle = (callback: (...args: unknown[]) => void) => {
  let requestId: number | undefined;

  const throttled = function (...args: unknown[]) {
    if (requestId === undefined) {
      requestId = requestAnimationFrame(() => {
        requestId = undefined;
        // 在进入下一帧时执行最新一次的调用参数
        callback(...args);
      });
    }
  };

  throttled.cancel = () => {
    // 若调度已排队但尚未执行，取消这次帧回调
    if (requestId !== undefined) {
      cancelAnimationFrame(requestId);
    }
    requestId = undefined;
  };

  return throttled;
};

export default rafThrottle;
