# Architecture Compliance Checklist

## 永久开发检查清单

每次提交前必须检查以下项目：

### 1. 目录结构检查
- [ ] 所有前端代码在 `/frontend-renderer/src` 中
- [ ] 所有运行时代码在 `/runtime-os/src` 中
- [ ] 根目录没有 `/src` 目录
- [ ] 没有合并两个 src 目录的迹象

### 2. useState 污染检查
- [ ] useState 仅用于：hover, modal, animation, local ui transition
- [ ] 没有使用 useState 存储核心业务状态
- [ ] 没有使用 useState 存储消息历史
- [ ] 没有使用 useState 存储 schema 或全局状态

### 3. Runtime Store 检查
- [ ] 所有核心状态已进入 Runtime Store：
  - [ ] schema
  - [ ] messages
  - [ ] history
  - [ ] memory
  - [ ] goals
  - [ ] projection
  - [ ] simulation
  - [ ] evolution

### 4. Action 驱动检查
- [ ] 没有组件直接修改状态
- [ ] 所有状态改变通过 dispatch(action) 进行
- [ ] action 定义在 `/runtime-os/src/actions/`

### 5. Projection Flow 检查
- [ ] 组件从 Projection Tree 读取数据
- [ ] 没有组件直接访问 Runtime State
- [ ] 使用了正确的投影选择器

### 6. 组件纯度检查
- [ ] 组件是 Pure Projection Unit（纯投影单元）
- [ ] 组件没有业务意识
- [ ] 组件没有包含 AI 逻辑
- [ ] 组件没有执行计算或模拟

### 7. 导入规范检查
- [ ] 使用了正确的路径别名：
  - [ ] `@` 指向 frontend-renderer
  - [ ] `@runtime` 指向 runtime-os/runtime
  - [ ] `@runtime-kernel` 指向 runtime-os/src/runtime-engine/core
- [ ] 没有使用相对路径 `../../../`
- [ ] 没有跨层乱引用

### 8. 命名规范检查
- [ ] Runtime 文件前缀：`runtime-*.ts`
- [ ] Projection 文件前缀：`projection-*.ts`
- [ ] Action 文件前缀：`action-*.ts`
- [ ] State 文件前缀：`state-*.ts`
- [ ] Cognition 文件前缀：`cognition-*.ts`
- [ ] Evolution 文件前缀：`evolution-*.ts`

### 9. 依赖方向检查
- [ ] Frontend → Runtime（✅ 允许）
- [ ] Runtime → Frontend（❌ 禁止）
- [ ] 没有循环依赖

### 10. Runtime 职责检查
Runtime 必须独占：
- [ ] Reality State
- [ ] Cognition
- [ ] Memory
- [ ] Evolution
- [ ] Goal System
- [ ] World Model
- [ ] Action Engine
- [ ] Temporal State
- [ ] Simulation
- [ ] Conscious Loop

### 11. Frontend 职责检查
Frontend 只能：
- [ ] Render Projection
- [ ] Dispatch Runtime Action
- [ ] Listen Runtime State
- [ ] Display Runtime Reality

Frontend 禁止：
- [ ] 管理核心状态
- [ ] 自治业务逻辑
- [ ] 自治世界模型
- [ ] 自治认知系统
- [ ] 自治演化系统

### 12. 运行时日志检查
- [ ] 新增模块已记录到 `/runtime-logs/RUNTIME_LOG_*.md`
- [ ] 状态变化已记录
- [ ] Action 变化已记录
- [ ] Projection 变化已记录
- [ ] Runtime 影响范围已记录
- [ ] 日志编号逐份递增

## 自动化验证脚本

建议的 ESLint 规则：

```json
{
  "rules": {
    "no-restricted-imports": [
      "error",
      {
        "patterns": [
          {
            "group": ["../src"],
            "message": "Import from @/ instead of ../src"
          },
          {
            "group": ["-Omni-Existence-Runtime-core/*"],
            "message": "Use @runtime/* instead"
          }
        ]
      }
    ]
  }
}
```

## 提交检查命令

```bash
# 检查是否有旧目录名称
grep -r "Omni-Existence-Runtime-core" --include="*.ts" --include="*.tsx" .

# 检查 useState 使用
grep -r "useState" frontend-renderer/src --include="*.tsx" | grep -v "hover\|modal\|animation\|ui"

# 检查是否有组件直接修改状态
grep -r "runtimeState\." frontend-renderer/src --include="*.tsx"

# 检查相对导入
grep -r "\.\.\/" frontend-renderer/src --include="*.ts" --include="*.tsx" | grep -v "node_modules"
```

---
Last Updated: 2026年5月22日
Architecture: AI Native Runtime OS - Sovereign Law 212
