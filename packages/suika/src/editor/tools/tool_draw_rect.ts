/**
 * 绘制矩形工具
 */

import { Rect } from "../../scene/rect";
import type { Editor } from "../editor";
import { DrawShapeTool } from "./tool_draw_shape";
import type { ITool } from "./type";

export class DrawRectTool extends DrawShapeTool implements ITool {
  static type = "drawRect";
  type = "drawRect";

  constructor(editor: Editor) {
    super(editor);
    this.ShapeCtor = Rect;
  }
}
