/**
 * 绘制矩形工具
 */

import type { Rect } from "../../scene/rect";
import type { IPoint } from "../../types";
import { getRectByTwoCoord } from "../../utils/graphics";
import type { Editor } from "../editor";
import type { ITool } from "./type";

export class DrawRectTool implements ITool {
  static type = "drawRect";
  type = "drawRect";
  lastPointer: IPoint = { x: -1, y: -1 };
  drawingRect: Rect | null = null;

  constructor(private editor: Editor) {}

  active() {
    this.editor.canvasElement.style.cursor = "crosshair";
  }

  inactive() {
    this.editor.canvasElement.style.cursor = "";
  }

  start(e: PointerEvent) {
    console.log("🚀 ~ 转换前:", e.clientX, e.clientY);

    this.lastPointer = this.editor.viewportCoordsToScene(e.clientX, e.clientY);

    console.log("🚀 ~ 转换后", this.lastPointer);
  }

  drag(e: PointerEvent) {
    // 当前鼠标位置
    const pointer: IPoint = this.editor.viewportCoordsToScene(
      e.clientX,
      e.clientY
    );

    const sceneGraph = this.editor.sceneGraph;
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

  end() {
    if (this.drawingRect === null) {
      return;
    }

    this.editor.commandManger.execCmd("AddRect", this.drawingRect);
    this.drawingRect = null;
  }
}
