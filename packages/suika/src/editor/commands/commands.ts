import type { Editor } from '../editor';
import { AddShapeCommand } from './draw_shape';
import { MoveElementsCommand } from './move_elements';
import type { ICommand } from './type';

type ICmdName = 'AddShape';

export class CommandManager {
  redoStack: ICommand[] = [];
  undoStack: ICommand[] = [];

  map: Record<string, new (...args: any[]) => ICommand>;

  constructor(private editor: Editor) {
    this.map = Object.assign(Object.create(null), {
      [AddShapeCommand.type]: AddShapeCommand,
      [MoveElementsCommand.type]: MoveElementsCommand,
    });
  }

  redo() {
    if (this.undoStack.length > 0) {
      const command = this.redoStack.pop();
      this.undoStack.push(command!);
      command?.redo();

      this.editor.selectedElements.clear();
      this.editor.sceneGraph.render();
    }
  }

  undo() {
    if (this.undoStack.length > 0) {
      const command = this.undoStack.pop();
      console.log('🚀 ~ CommandManager ~ undo ~ command:', command);
      this.redoStack.push(command!);
      command?.undo();

      this.editor.selectedElements.clear();
      this.editor.sceneGraph.render();
    }
  }

  pushCommand(cmd: ICommand) {
    this.undoStack.push(cmd);
    console.log('🚀 ~  undoStack:', this.undoStack);
    this.redoStack = [];
    console.log('🚀 ~ redoStack:', this.redoStack);
  }

  execCmd(cmdName: ICmdName, ...options: any[]) {
    const Ctor = this.map[cmdName];

    const cmd = new Ctor(this.editor.sceneGraph, ...options);

    this.undoStack.push(cmd);
    this.redoStack = [];
  }
}
