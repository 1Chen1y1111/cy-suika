### 📁 项目整体结构

```
cy-suika/
├── packages/suika/          # 主要的编辑器包
│   ├── src/
│   │   ├── App.tsx         # React 应用入口
│   │   ├── main.tsx        # 渲染入口
│   │   ├── components/     # React UI 组件
│   │   ├── editor/         # 核心编辑器逻辑
│   │   ├── scene/          # 场景图和图形对象
│   │   ├── types/          # TypeScript 类型定义
│   │   └── utils/          # 工具函数
│   └── package.json
└── pnpm-workspace.yaml     # monorepo 配置
```

### 🏗️ 核心架构流程

#### 1. **React 层级结构**

```
main.tsx
  └── App.tsx
      └── Editor.tsx (React组件)
          ├── ToolBar.tsx      # 工具栏
          ├── ZoomActions.tsx  # 缩放控制
          └── <canvas />       # 画布元素
```

#### 2. **编辑器核心类层次**

```
Editor (核心编辑器类)
├── SceneGraph           # 场景图管理
├── ToolManager          # 工具管理器
├── CommandManager       # 命令管理器 (撤销/重做)
├── ZoomManager          # 缩放管理器
├── ViewportManager      # 视口管理器
├── HostEventManager       # 快捷键管理器
└── SelectedElements     # 选中元素管理
```

### 🔄 数据流和交互流程

#### **初始化流程**

1. **React 组件挂载** (`Editor.tsx`)

   - 创建 `<canvas>` 元素的 ref
   - 初始化 `GraphEditor` 实例
   - 通过 `EditorContext` 提供给子组件

2. **编辑器实例化** (`editor.ts`)
   - 获取 canvas 2D 上下文
   - 初始化各个管理器
   - 绑定事件监听器
   - 设置默认视口

#### **用户交互流程**

```
用户操作 → ToolManager → 具体Tool → Command → SceneGraph → 重新渲染
```

1. **工具选择**：用户点击工具栏 → `ToolManager.setTool()` → 激活对应工具

2. **画布操作**：

   - `pointerdown` → `tool.start()`
   - `pointermove` → `tool.drag()`
   - `pointerup` → `tool.end()`

3. **命令执行**：工具操作 → 生成命令 → `CommandManager` 执行 → 修改场景图

4. **渲染更新**：场景图变化 → `SceneGraph.render()` → Canvas 重绘

### 🛠️ 核心组件详解

#### **1. Editor 类** (编辑器核心)

- **职责**：统一管理所有子系统，提供坐标转换等核心功能
- **关键方法**：
  - `viewportCoordsToScene()` - 视口坐标转场景坐标
  - `sceneCoordsToViewport()` - 场景坐标转视口坐标

#### **2. ToolManager** (工具管理器)

- **职责**：管理不同的绘图工具（矩形、选择、拖拽画布）
- **工具类型**：
  - `DrawRectTool` - 绘制矩形
  - `SelectTool` - 选择和移动元素
  - `DragCanvasTool` - 拖拽画布

#### **3. SceneGraph** (场景图)

- **职责**：管理所有图形元素，处理渲染和碰撞检测
- **关键功能**：
  - 元素管理（添加、删除、查找）
  - 选择框渲染
  - 碰撞检测
  - 坐标变换处理

#### **4. CommandManager** (命令管理器)

- **职责**：实现撤销/重做功能
- **命令类型**：
  - `DrawRectCommand` - 绘制矩形命令
  - `MoveElementsCommand` - 移动元素命令
  - `SetElementsAttrsCommand` - 设置元素属性命令

### 🎨 渲染管道

```
SceneGraph.render()
├── 1. 清空画布
├── 2. 设置坐标变换 (缩放 + 平移)
├── 3. 渲染所有图形元素
├── 4. 渲染辅助元素
│   ├── 选中框
│   ├── 选区框
│   └── 旋转控制点
└── 5. 恢复坐标系
```

### 🔧 工具系统架构

每个工具都实现 `ITool` 接口：

```typescript
interface ITool {
  type: string;
  active: () => void; // 工具激活
  inactive: () => void; // 工具停用
  start: (event) => void; // 开始操作
  drag: (event) => void; // 拖拽过程
  end: (event) => void; // 结束操作
}
```

**工具执行流程**：

1. 用户选择工具 → `ToolManager.setTool()`
2. 鼠标事件 → `ToolManager` 分发给当前工具
3. 工具执行具体逻辑 → 生成命令
4. 命令执行 → 修改场景图 → 触发重渲染

### 📊 状态管理

- **React 状态**：UI 组件状态（工具选择、缩放级别等）
- **编辑器状态**：通过各个 Manager 类管理
  - `SelectedElements` - 选中元素
  - `ViewportManager` - 视口状态
  - `ZoomManager` - 缩放状态

### 🔄 坐标系统

项目使用两套坐标系：

- **视口坐标**：Canvas 画布坐标
- **场景坐标**：逻辑坐标（考虑缩放和平移）

通过 `Editor` 类的方法进行转换，确保用户操作和图形渲染的一致性。
