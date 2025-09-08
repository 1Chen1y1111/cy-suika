import hotkeys from "hotkeys-js";
import type { IPoint } from "../../../types";
import { getClosestVal, shallowCompare } from "../../../utils/common";
import { calRadian } from "../../../utils/graphics";
import { SetElementsAttrs } from "../../commands/set_elements_attrs";
import type { Editor } from "../../editor";
import type { IBaseTool } from "../type";

/**
 * 选中工具的
 *
 * 移动元素场景
 */
export class SelectRotationTool implements IBaseTool {
  startPointer: IPoint = { x: -1, y: -1 }; // 暂时用不上
  lastPointer: IPoint | null = null;
  startPoints: IPoint[] = [];

  prevRotation: Array<number | undefined> = [];
  rotation?: number;

  constructor(private editor: Editor) {}

  private shiftPressHandler = () => {
    if (hotkeys.shift) {
      this.rotateSelectedElements();
    }
  };

  active() {
    hotkeys("*", { keydown: true, keyup: true }, this.shiftPressHandler);
  }

  inactive() {
    hotkeys.unbind("*", this.shiftPressHandler);
  }

  start(e: PointerEvent) {
    this.startPointer = this.editor.viewportCoordsToScene(e.clientX, e.clientY);
    this.lastPointer = null;

    const selectedElements = this.editor.selectedElements.value;
    this.prevRotation = selectedElements.map((el) => el.rotation || 0);
  }

  drag(e: PointerEvent) {
    this.lastPointer = this.editor.viewportCoordsToScene(e.clientX, e.clientY);

    this.rotateSelectedElements();
  }

  private rotateSelectedElements() {
    const lastPointer = this.lastPointer;
    console.log("🚀 ~ 111:", lastPointer)
    if (!lastPointer) return;

    // 计算旋转角度
    const selectedElements = this.editor.selectedElements.value;
    // TODO: 多个元素旋转比较复杂，晚点再实现，单个元素旋转
    if (selectedElements.length === 1) {
      const element = selectedElements[0];
      const { x, y, width, height } = element;

      // 元素中心点
      const cx = x + width / 2;
      const cy = y + height / 2;

      // 计算向量夹角
      let rotation = calRadian(cx, cy, lastPointer.x, lastPointer.y);
      console.log("🚀 ~ SelectRotationTool ~ rotateSelectedElements ~ rotation:", rotation)

      if (this.editor.isShiftPressing) {
        const lockRotation = this.editor.setting.lockRotation;
        rotation = getClosestVal(rotation, lockRotation);
      }

      element.rotation = rotation;
      this.rotation = rotation;

      this.editor.sceneGraph.render();
    } else if (selectedElements.length > 1) {
      throw new Error("选中的元素为多个的情况，还没实现");
    } else {
      throw new Error("选中的元素只有一个");
    }
  }

  end() {
    const selectedElements = this.editor.selectedElements.value;
    const finalRotation = selectedElements.map((el) => el.rotation || 0);

    if (
      this.rotation !== undefined &&
      shallowCompare(this.prevRotation, finalRotation)
    ) {
      this.editor.commandManger.pushCommand(
        new SetElementsAttrs(
          selectedElements,
          {
            rotation: this.rotation,
          },
          this.prevRotation.map((rotation) => ({ rotation }))
        )
      );
    }
  }
}
