# RUNTIME_LOG_001.md

## 标题
AI Native Runtime OS — Sovereign Architecture Implementation
重构日期：2026年5月22日

## 变更内容

### 1. 目录重构
#### 重命名
- /-Omni-Existence-Runtime-core → /runtime-os
  - 语义：AI Native Reality Core（核心现实层）

#### 新建目录
- /frontend-renderer
  - 语义：Projection Renderer（投影渲染层）
  - 包含：/src（所有前端代码）

### 2. 永久文件结构
```
/www/wwwroot/core
├── /frontend-renderer         # 现实投影层
│   ├── /src
│   │   ├── /components        # 投影单元（纯组件）
│   │   ├── /lib               # 前端工具库
│   │   ├── /data              # 前端数据定义
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── firebase-applet-config.json
│   └── （其他前端资源）
│
├── /runtime-os                # AI Native OS 核心
│   ├── /src
│   │   ├── /runtime           # 运行时核心
│   │   ├── /runtime-engine    # 执行引擎
│   │   │   ├── /actions       # Action 系统
│   │   │   ├── /ai            # AI 网关
│   │   │   ├── /core          # 意识内核
│   │   │   ├── /cognition     # 认知系统
│   │   │   └── ...（其他子系统）
│   │   ├── /components        # 运行时组件
│   │   └── ...
│   ├── vite.config.ts         # 运行时构建配置
│   └── tsconfig.json
│
├── /runtime-logs              # 运行时变化日志
│   └── RUNTIME_LOG_*.md       # （逐份递增）
│
├── vite.config.ts             # 主构建配置（指向 frontend-renderer）
├── tsconfig.json              # 主 TS 配置（定义路径别名）
├── package.json               # 主项目依赖
└── server.ts                  # 主后端服务
```

### 3. 配置文件更新

#### vite.config.ts
- 设置 `root: 'frontend-renderer'` 使 Vite 指向前端根目录
- 添加别名：
  - `@` → `frontend-renderer`
  - `@runtime` → `runtime-os/runtime`

#### tsconfig.json
- 更新路径映射：
  - `@/*` → `./frontend-renderer/*`
  - `@runtime/*` → `./runtime-os/runtime/*`
  - `@runtime-kernel/*` → `./runtime-os/src/runtime-engine/core/*`

### 4. 代码路径修复

#### frontend-renderer/src/lib/googleDrive.ts
- 修改：`import firebaseConfig from '../../firebase-applet-config.json'`
- 改为：`import firebaseConfig from '../firebase-applet-config.json'`
- 原因：firebase-applet-config.json 已复制到 frontend-renderer 根目录

### 5. 旧结构清理
- 删除：根目录旧 `/src` 目录
  - 所有文件已迁移到 `/frontend-renderer/src`
  - 避免混乱和重复导入

### 6. 永久架构原则

#### 现实流向
```
Runtime OS (唯一现实源)
    ↓
Projection Engine (投影引擎)
    ↓
Projection Tree (投影树)
    ↓
Frontend Renderer (投影渲染)
    ↓
User Interface
```

#### 导入规范（永久遵守）
```
Frontend 导入 Runtime：
import runtime from "@runtime/runtime-core"
✅ 允许

Frontend 导入核心内核：
import kernel from "@runtime-kernel/core"
✅ 允许

Frontend 在组件中使用 useState：
const [hover, setHover] = useState(false)
✅ 仅允许：UI 临时状态（hover, modal, animation）

Runtime 导入 Frontend：
import Frontend from "@/components"
❌ 禁止（单向依赖）

Frontend 直接修改 Runtime 状态：
runtimeState.messages = []
❌ 禁止

组件直接执行业务逻辑：
const data = computeAI()
❌ 禁止
```

#### 开发流程（永久执行）
1. **定义 Runtime State**
   - 在 `/runtime-os/src/state/` 中定义状态结构

2. **定义 Runtime Action**
   - 在 `/runtime-os/src/actions/` 中定义 action 类型和处理器

3. **定义 Projection**
   - 在 `/runtime-os/src/projection/` 中定义投影数据结构

4. **React 组件接入**
   - 在 `/frontend-renderer/src/components/` 中创建投影单元
   - 从 Runtime 读取投影数据
   - dispatch(action) 与 Runtime 通信

### 7. 命名规范（永久遵守）

| 前缀 | 含义 | 位置示例 |
|------|------|---------|
| `runtime-` | 运行时模块 | `/runtime-os/src/runtime-*.ts` |
| `projection-` | 投影相关 | `/runtime-os/src/projection-*.ts` |
| `action-` | Action 定义 | `/runtime-os/src/actions/action-*.ts` |
| `state-` | 状态管理 | `/runtime-os/src/state/state-*.ts` |
| `cognition-` | 认知系统 | `/runtime-os/src/runtime-engine/cognition/*.ts` |
| `evolution-` | 演化系统 | `/runtime-os/src/runtime-engine/evolution/*.ts` |

## 影响范围

- ✅ 目录结构：完全重构
- ✅ 构建配置：已更新
- ✅ TS 路径映射：已更新
- ✅ 导入路径：核心修复完成
- ✅ 运行时日志系统：已建立

## 验证检查

- [x] 两个 src 永久分离（frontend-renderer/src ↔ runtime-os/src）
- [x] 根目录旧 src 已删除
- [x] vite.config.ts 指向 frontend-renderer
- [x] tsconfig.json 路径别名正确
- [x] Firebase 配置文件已复制到 frontend-renderer
- [x] 导入路径已修复
- [x] runtime-logs 系统已建立

## 后续任务

1. **验证构建**
   ```bash
   npm run build
   npm run dev
   ```

2. **扫描所有文件**
   - 确保没有遗留的 `../../` 导入指向错误位置
   - 验证所有 import 语句符合新架构

3. **建立代码检查工具**
   - 创建 ESLint 规则防止违反架构法
   - 验证 useState 仅用于 UI 临时状态

4. **文档化 API**
   - 记录 Runtime 的公共接口
   - 记录 Frontend 应该如何与 Runtime 通信

## 最终宣言

**这是永久架构。不得回退。**

```
Runtime OS = 唯一现实层
Frontend Renderer = 现实投影层
目标 = AI 文明现实操作系统
```

---
Created: 2026年5月22日
Agent: Runtime Sovereign Architecture Implementer
