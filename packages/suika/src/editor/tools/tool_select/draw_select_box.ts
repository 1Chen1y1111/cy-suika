import type { IPoint } from '../../../types';
import { getRectByTwoCoord } from '../../../utils/graphics';
import type { Editor } from '../../editor';
import type { IBaseTool } from '../type';

/**
 * 绘制选区框
 */
export class DrawSelectionBox implements IBaseTool {
  private lastPointer: IPoint = { x: -1, y: -1 };
  private isShiftPressingWhenStart = false;

  constructor(private editor: Editor) {}

  active() {
    // do nothing
  }

  inactive() {
    // do nothing
  }

  start(e: PointerEvent) {
    this.isShiftPressingWhenStart = false;

    if (this.editor.hostEventManager.isShiftPressing) {
      this.isShiftPressingWhenStart = true;
    } else {
      this.editor.selectedElements.clear();
    }

    const viewportPos = this.editor.getPointerXY(e);
    this.lastPointer = this.editor.viewportCoordsToScene(
      viewportPos.x,
      viewportPos.y,
    );

    this.editor.sceneGraph.render();

    // 设置选区
    this.editor.sceneGraph.setSelection(this.lastPointer);
  }

  drag(e: PointerEvent) {
    const viewportPos = this.editor.getPointerXY(e);
    const pointer = this.editor.viewportCoordsToScene(
      viewportPos.x,
      viewportPos.y,
    );

    const box = getRectByTwoCoord(this.lastPointer, pointer);

    this.editor.sceneGraph.setSelection(box);
    this.editor.sceneGraph.render();
  }

  end() {
    const elements = this.editor.sceneGraph.getElementsInSelection();

    if (this.isShiftPressingWhenStart) {
      this.editor.selectedElements.toggleElement(elements);
    } else {
      this.editor.selectedElements.setItems(elements);
    }

    this.editor.sceneGraph.selection = null;
    this.editor.sceneGraph.render();

    this.isShiftPressingWhenStart = false;
  }
}
