import type { Rect, SceneGraph } from "./scene-graph";

type ICmdName = "AddRect";

interface Command {
  redo: (...args: any) => any;
  undo: (...args: any) => any;
}

type IAddRectCommand = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export class CommandManager {
  redoStack: Command[] = [];
  undoStack: Command[] = [];

  constructor(private sceneGraph: SceneGraph) {}

  redo() {
    if (this.undoStack.length > 0) {
      const command = this.redoStack.pop();
      this.undoStack.push(command!);
      command?.redo();
      this.sceneGraph.render();
    }
  }

  undo() {
    if (this.undoStack.length > 0) {
      const command = this.undoStack.pop();
      this.redoStack.push(command!);
      command?.undo();
      this.sceneGraph.render();
    }
  }

  execCmd(cmdName: ICmdName, ...options: any[]) {
    if (cmdName === AddRectCommand.type) {
      const _options = options[0];
      const cmd = new AddRectCommand(this.sceneGraph, _options);
      this.undoStack.push(cmd);
      this.redoStack = [];
    }
  }
}

/**
 * 创建矩形
 */
class AddRectCommand implements Command {
  static readonly type = "AddRect";

  element: Rect;
  idx = -1;

  constructor(private sceneGraph: SceneGraph, rect: Rect) {
    this.element = rect;
    // 不创建 rect
  }

  redo() {
    // 往树中加上矩形对象
    this.sceneGraph.appendChild(this.element, this.idx);
  }

  undo() {
    this.idx = this.sceneGraph.removeChild(this.element);
  }
}
