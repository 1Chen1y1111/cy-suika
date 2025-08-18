/**
 * 绘制矩形工具
 */

import type { Rect } from "../../scene/scene-graph";
import type { IPoint } from "../../types";
import { getRectByTwoCoord } from "../../utils/graphics";
import type { Editor } from "../editor";
import type { ITool } from "./type";

export class DrawRectTool implements ITool {
  // 静态成员只能通过类名访问
  static type = "drawRect";
  type = "drawRect";

  // 上一次的鼠标位置
  lastPointer: IPoint = { x: -1, y: -1 };

  // 正在绘制的矩形
  drawingRect: Rect | null = null;

  constructor(private editor: Editor) {}

  active() {
    // 设置鼠标样式
    this.editor.canvasElement.style.cursor = "crosshair";
  }

  inactive() {
    this.editor.canvasElement.style.cursor = "";
  }

  start(e: PointerEvent) {
    this.lastPointer = {
      x: e.clientX,
      y: e.clientY,
    };
  }

  drag(e: PointerEvent) {
    // 当前鼠标位置
    const pointer: IPoint = {
      x: e.clientX,
      y: e.clientY,
    };

    //  拖拽
    const sceneGraph = this.editor.sceneGraph;
    // 起点
    const lastPointer = this.lastPointer;

    const rect = getRectByTwoCoord(lastPointer, pointer);

    // 更新或创建矩形
    if (this.drawingRect) {
      this.drawingRect.x = rect.x;
      this.drawingRect.y = rect.y;
      this.drawingRect.width = rect.width;
      this.drawingRect.height = rect.height;
    } else {
      this.drawingRect = sceneGraph.addRect({
        ...rect,
        fill: this.editor.setting.fill,
      });
    }

    // 渲染
    this.editor.selectedElements.setItems([this.drawingRect]);
    sceneGraph.render();
  }

  end(e: PointerEvent) {
    // 释放
    if (this.drawingRect === null) {
      return;
    }

    this.editor.commandManger.execCmd("AddRect", this.drawingRect);
    this.drawingRect = null;
  }
}
