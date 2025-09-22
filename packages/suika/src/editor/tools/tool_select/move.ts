import type { IPoint } from '../../../types';
import { noop } from '../../../utils/common';
import { MoveElementsCommand } from '../../commands/move_elements';
import type { Editor } from '../../editor';
import type { IBaseTool } from '../type';

/**
 * 选中工具的一个分支
 *
 * 移动元素
 */
export class SelectMoveTool implements IBaseTool {
  startPointer: IPoint = { x: -1, y: -1 };
  startPoints: IPoint[] = [];
  dragPoint!: IPoint;
  dx = 0;
  dy = 0;

  unbindEvent: () => void = noop;

  constructor(private editor: Editor) {}

  active() {
    const hostEventManager = this.editor.hostEventManager;
    const moveWhenToggleShift = () => {
      if (this.dragPoint) {
        this.move();
      }
    };

    hostEventManager.on('shiftToggle', moveWhenToggleShift);
    this.unbindEvent = () => {
      hostEventManager.off('shiftToggle', moveWhenToggleShift);
    };
  }

  inactive() {
    this.unbindEvent();
  }

  start(e: PointerEvent) {
    const viewportPos = this.editor.getPointerXY(e);
    this.startPointer = this.editor.viewportCoordsToScene(
      viewportPos.x,
      viewportPos.y,
    );
    const selectedElements = this.editor.selectedElements.getItems();
    this.startPoints = selectedElements.map((element) => ({
      x: element.x,
      y: element.y,
    }));
  }

  drag(e: PointerEvent) {
    this.dragPoint = this.editor.getPointerXY(e);
    this.move();
  }

  private move() {
    const { x, y } = this.editor.viewportCoordsToScene(
      this.dragPoint.x,
      this.dragPoint.y,
    );

    let dx = (this.dx = x - this.startPointer.x);
    let dy = (this.dy = y - this.startPointer.y);

    if (this.editor.hostEventManager.isShiftPressing) {
      if (Math.abs(dx) > Math.abs(dy)) {
        dy = 0;
      } else {
        dx = 0;
      }
    }

    const selectedElements = this.editor.selectedElements.getItems();
    const startPoints = this.startPoints;

    for (let i = 0, len = selectedElements.length; i < len; i++) {
      selectedElements[i].x = startPoints[i].x + dx;
      selectedElements[i].y = startPoints[i].y + dy;
    }

    this.editor.sceneGraph.render();
  }

  end() {
    this.editor.commandManger.pushCommand(
      new MoveElementsCommand(
        this.editor.selectedElements.getItems(),
        this.dx,
        this.dy,
      ),
    );
  }
}
