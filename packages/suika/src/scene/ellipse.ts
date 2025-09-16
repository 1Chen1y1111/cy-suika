import type { IBox } from "../types";
import { Graph, type IGraph } from "./graph";

export interface IEllipseGraph extends IGraph, IBox {}

export class Ellipse extends Graph {
  constructor(options: IEllipseGraph) {
    super(options);
  }
}
