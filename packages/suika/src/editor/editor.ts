import hotkeys from "hotkeys-js";
import type { IBox } from "../types";
import { Setting } from "./setting";
import SelectedElements from "./selected_elements";
import { ToolManager } from "./tools/tool_manager";
import { CommandManager } from "./commands/commands";
import { SceneGraph } from "../scene/scene-graph";

interface IEditorOptions {
  canvasElement: HTMLCanvasElement;
}

export class Editor {
  // 画布元素
  canvasElement: HTMLCanvasElement;
  // 画布上下文
  ctx: CanvasRenderingContext2D;
  // 图形树
  sceneGraph: SceneGraph;
  // 设置
  setting: Setting;
  // 视口
  viewport: IBox;
  // 工具管理器
  toolManager: ToolManager;
  // 命令管理器
  commandManger: CommandManager;
  // 选中的元素
  selectedElements: SelectedElements;

  isShiftPressing = false;

  constructor(options: IEditorOptions) {
    this.canvasElement = options.canvasElement;

    this.ctx = this.canvasElement.getContext("2d") as CanvasRenderingContext2D;

    this.sceneGraph = new SceneGraph(this);

    this.setting = new Setting();

    this.toolManager = new ToolManager(this);

    this.commandManger = new CommandManager(this);

    this.selectedElements = new SelectedElements();

    // 设置视口
    this.setViewport({
      x: 0,
      y: 0,
      width: document.body.clientWidth,
      height: document.body.clientHeight,
    });
  }

  setViewport(box: IBox) {
    this.viewport = { ...box };
  }

  bindHotkeys() {
    hotkeys("ctrl+z, command+z", { keydown: true }, () => {
      this.commandManger.undo();
    });

    hotkeys("ctrl+shift+z, command+shift+z", { keydown: true }, () => {
      this.commandManger.redo();
    });

    hotkeys("*", { keydown: true, keyup: true }, (event) => {
      if (hotkeys.shift) {
        if (event.type === "keydown") {
          this.isShiftPressing = true;
        } else if (event.type === "keyup") {
          this.isShiftPressing = false;
        }
      }
    });
  }

  destroy() {
    this.toolManager.unbindEvent();
    hotkeys.unbind();
  }
}
