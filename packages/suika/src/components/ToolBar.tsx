import classNames from "classnames";
import { useContext, useEffect, useState, type FC } from "react";
import { EditorContext } from "../context";
import "./Toolbar.scss";

const ToolBar: FC = () => {
  const editor = useContext(EditorContext);
  const [tool, setTool] = useState("");

  useEffect(() => {
    if (editor) {
      setTool(editor.toolManager.getToolName() || "");
      editor.toolManager.on("change", (toolName: string) => {
        setTool(toolName);
      });
    }
  }, [editor]);

  return (
    <div className="suika-tool-bar">
      <button
        className={classNames({ active: tool === "select" })}
        onClick={() => {
          editor?.toolManager.setTool("select");
        }}
      >
        选择
      </button>
      <button
        className={classNames({
          active: tool === "drawRect",
        })}
        onClick={() => {
          editor?.toolManager.setTool("drawRect");
        }}
      >
        矩形
      </button>
      <button
        className={classNames({ active: tool === "drawEllipse" })}
        onClick={() => {
          editor?.toolManager.setTool("drawEllipse");
        }}
      >
        椭圆
      </button>
      <button
        className={classNames({ active: tool === "dragCanvas" })}
        onClick={() => {
          editor?.toolManager.setTool("dragCanvas");
        }}
      >
        拖拽画布
      </button>
    </div>
  );
};

export default ToolBar;
