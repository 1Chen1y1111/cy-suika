import type { Graph } from "../../scene/graph";
import type { SceneGraph } from "../../scene/scene-graph";
import type { ICommand } from "./type";

/**
 * 创建图形
 */
export class AddShapeCommand implements ICommand {
  static readonly type = "AddShape";

  idx = -1;

  constructor(private sceneGraph: SceneGraph, private element: Graph) {}

  redo() {
    // 往树中加上形状对象
    this.sceneGraph.appendChild(this.element, this.idx);
  }

  undo() {
    this.idx = this.sceneGraph.removeChild(this.element);
  }
}
