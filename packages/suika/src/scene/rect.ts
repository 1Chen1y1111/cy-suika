import type { IRect } from "../types";
import { Graph, type IGraph } from "./graph";

export interface RectGraph extends IGraph, IRect {}

export class Rect extends Graph {
  constructor(options: RectGraph) {
    super(options);
  }
}
