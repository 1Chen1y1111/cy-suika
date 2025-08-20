/**
 * Canvas API 简单封装
 */

/**
 * 绘制圆
 * @param ctx 画布
 * @param cx 圆心 x
 * @param cy 圆心 y
 * @param radius 半径
 * @example
 * drawCircle(ctx, 100, 100, 50);
 */
export const drawCircle = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number
) => {
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill();
  ctx.closePath();
};

/**
 * 绘制时应用旋转
 * @param ctx 画布
 * @param angle 旋转角度
 * @param cx 旋转中心点 x
 * @param cy 旋转中心点 y
 * @example
 * rotateInCanvas(ctx, Math.PI / 4, 100, 100);
 */
export const rotateInCanvas = (
  ctx: CanvasRenderingContext2D,
  angle: number,
  cx?: number,
  cy?: number
) => {
  // 如果传了中心点，则先平移到中心点，再旋转，再平移回来
  const hasCenterParam = cx !== undefined && cy !== undefined;
  if (hasCenterParam) {
    ctx.translate(cx, cy);
  }
  ctx.rotate(angle);
  if (hasCenterParam) {
    ctx.translate(-cx, -cy);
  }
};
