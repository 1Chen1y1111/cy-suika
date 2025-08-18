import { createContext } from "react";
import type { Editor } from "./editor/editor";

const EditorContext = createContext<Editor | null>(null);

export { EditorContext };
