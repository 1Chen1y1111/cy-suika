import type { IBox } from "../types";
import { CommandManager } from "./commands";
import { SceneGraph } from "./scene-graph";
import { Setting } from "./setting";
import { ToolManager } from "./tools/toolManager";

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
  toolManage: ToolManager;
  // 命令管理器
  commandManger: CommandManager;

  constructor(options: IEditorOptions) {
    this.canvasElement = options.canvasElement;

    this.ctx = this.canvasElement.getContext("2d") as CanvasRenderingContext2D;

    this.sceneGraph = new SceneGraph(this);

    this.setting = new Setting();

    this.toolManage = new ToolManager(this);

    this.commandManger = new CommandManager(this.sceneGraph);

    this.viewport = {
      x: 0,
      y: 0,
      width: document.body.clientWidth,
      height: document.body.clientHeight,
    };
  }

  destroy() {
    this.toolManage.unbindEvent();
  }
}
