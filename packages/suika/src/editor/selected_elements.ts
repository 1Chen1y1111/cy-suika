import type { Rect } from "./scene-graph";

export default class SelectedElements {
  value: Rect[] = [];

  setItems(items: Rect[]) {
    this.value = items;
  }

  clear() {
    this.value = [];
  }
}
