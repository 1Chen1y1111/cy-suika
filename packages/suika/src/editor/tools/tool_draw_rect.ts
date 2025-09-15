/**
 * 绘制矩形工具
 */

import hotkeys from "hotkeys-js";
import type { Rect } from "../../scene/rect";
import type { IPoint } from "../../types";
import { noop } from "../../utils/common";
import { normalizeRect } from "../../utils/graphics";
import type { Editor } from "../editor";
import type { ITool } from "./type";

export class DrawRectTool implements ITool {
  static type = "drawRect";
  type = "drawRect";
  startPointer: IPoint = { x: -1, y: -1 };
  lastDragPointer!: IPoint;
  lastDragPointerInViewport!: IPoint;
  drawingRect: Rect | null = null;

  isDragging = false;
  unbindEvent: () => void = noop;

  constructor(private editor: Editor) {}

  active() {
    const editor = this.editor;
    editor.setCursor("crosshair");

    const hotkeysManager = editor.hotkeysManager;

    const updateRectWhenShiftToggle = () => {
      if (this.isDragging) {
        this.updateRect();
      }
    };

    hotkeysManager.on("shiftToggle", updateRectWhenShiftToggle);

    /**
     * 视口移动时更新矩形
     */
    const updateRectWhenViewportTranslate = () => {
      if (this.editor.hotkeysManager.isDraggingCanvasBySpace) {
        return;
      }

      if (this.isDragging) {
        this.lastDragPointer = this.editor.viewportCoordsToScene(
          this.lastDragPointerInViewport.x,
          this.lastDragPointerInViewport.y
        );

        this.updateRect();
      }
    };

    editor.viewportManager.on("xOrYChange", updateRectWhenViewportTranslate);

    this.unbindEvent = () => {
      hotkeysManager.off("shiftToggle", updateRectWhenShiftToggle);
      editor.viewportManager.off("xOrYChange", updateRectWhenViewportTranslate);
    };
  }

  inactive() {
    this.editor.setCursor("");
    this.unbindEvent();
  }

  start(e: PointerEvent) {
    if (this.editor.hotkeysManager.isDraggingCanvasBySpace) {
      return;
    }

    this.startPointer = this.editor.viewportCoordsToScene(e.clientX, e.clientY);
    this.drawingRect = null;
    this.isDragging = false;
  }

  drag(e: PointerEvent) {
    if (this.editor.hotkeysManager.isDraggingCanvasBySpace) {
      return;
    }

    this.isDragging = true;
    this.lastDragPointerInViewport = {
      x: e.clientX,
      y: e.clientY,
    };

    this.lastDragPointer = this.editor.viewportCoordsToScene(
      e.clientX,
      e.clientY
    );

    this.updateRect();
  }

  updateRect() {
    const { x, y } = this.lastDragPointer;
    const sceneGraph = this.editor.sceneGraph;
    const { x: startX, y: startY } = this.startPointer;

    const width = x - startX;
    const height = y - startY;

    let rect = {
      x: startX,
      y: startY,
      width,
      height,
    };

    // 按住 shift 绘制正方形
    if (this.editor.hotkeysManager.isShiftPressing) {
      if (Math.abs(width) > Math.abs(height)) {
        rect.height = Math.sign(height) * Math.abs(width);
      } else {
        rect.width = Math.sign(width) * Math.abs(height);
      }
    }

    rect = normalizeRect(rect);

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
    if (this.editor.hotkeysManager.isDraggingCanvasBySpace) {
      return;
    }

    this.isDragging = false;

    const endPointer = this.editor.viewportCoordsToScene(e.clientX, e.clientY);
    if (this.drawingRect === null) {
      const { x: cx, y: cy } = endPointer;
      const width = this.editor.setting.drawRectDefaultWidth;
      const height = this.editor.setting.drawRectDefaultHeight;

      this.drawingRect = this.editor.sceneGraph.addRect({
        x: cx - width / 2,
        y: cy - height / 2,
        width,
        height,
        fill: this.editor.setting.fill,
      });

      this.editor.selectedElements.setItems([this.drawingRect]);
      this.editor.sceneGraph.render();
    }

    this.editor.commandManger.execCmd("AddRect", this.drawingRect);
  }
}
