export class Setting {
  canvasBgColor = '#f4f4f4'; // 画布背景颜色
  stroke = ''; // 线条颜色
  fill = '#D9D9D9'; // 填充颜色
  guideBBoxStroke = '#1592fe'; // 引导框颜色
  selectionStroke = '#0f8eff'; // 选中框颜色
  selectionFill = '#0f8eff33'; // 选中框填充颜色

  /**** 变形相关 ****/
  handleRotationStroke = '#1592fe'; // 旋转手柄边框颜色
  handleRotationFill = '#fff'; // 旋转手柄填充颜色
  handleRotationStrokeWidth = 2; // 旋转手柄边框宽度
  handleRotationRadius = 4; // 旋转手柄半径
  handleRotationLineLength = 14; // 旋转手柄线长

  lockRotation = Math.PI / 12; // 旋转时，通过 shift 约束旋转角度为该值的整数倍。

  zoomStep = 0.27; // 缩放比例步长
  zoomMax = 256; // 最大缩放比例
  zoomMin = 0.02; // 最小缩放比例

  drawRectDefaultWidth = 100; // 绘制矩形工具，如果不拖拽就不会产生宽高。此时提供矩形的宽度
  drawRectDefaultHeight = 100; // 高度，同上

  /**** 标尺相关 ****/
  minStepInViewport = 50; // 视口区域下的最小步长
  rulerBgColor = '#fff'; // 标尺背景颜色
  rulerStroke = '#e6e6e6'; // 标尺边框颜色
  rulerMarkStroke = '#c1c1c1'; // 标尺刻度颜色
  rulerWidth = 20; // 宽度
  rulerMarkSize = 4; // 标尺刻度高度

  /**** 网格相关 ****/
  snapToPixelGrid = true; // 是否吸附到像素网格
  minPixelGridZoom = 8; // 大于该 zoom 菜绘制网格
  pixelStroke = '#e0e0e055'; // 提供透明度

  offsetX = 0; // 鼠标坐标位置的修正值
  offsetY = 0;
}
