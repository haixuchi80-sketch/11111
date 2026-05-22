# AI AGENT ENTRY PROTOCOL

**Before ANY coding work, read this file completely.**

---

## 🔴 CRITICAL: Read These Files FIRST

Every AI agent MUST read in this exact order:

### 1️⃣ System Architecture (5 min)
```
/AI_RULES/00_SYSTEM.md
```
Learn:
- What this project actually is
- Why runtime-os is the "reality source"
- Why frontend-renderer is only "projection"
- The one-way dependency rule

### 2️⃣ Forbidden Things (5 min)
```
/AI_RULES/07_FORBIDDEN.md
```
Learn:
- ❌ NEVER create frontend-v2
- ❌ NEVER duplicate runtime
- ❌ NEVER create temporary folders
- ❌ NEVER use useState for business state

### 3️⃣ Agent Workflow (10 min)
```
/AI_RULES/09_AGENT_WORKFLOW.md
```
Learn:
- Before coding: scan project structure
- Before coding: check existing systems
- During coding: follow development checklist
- After coding: create runtime log

### 4️⃣ Logging Protocol (5 min)
```
/AI_RULES/10_RUNTIME_LOG_PROTOCOL.md
```
Learn:
- Every session creates: /runtime-logs/RUNTIME_LOG_XXX.md
- What to include in logs
- How to document breaking changes
- Migration procedures

---

## 🏗️ Architecture at a Glance

```
┌─────────────────────────────────────────────────────┐
│                    User Interface                    │
└─────────────────────────────────────────────────────┘
                          ↑
┌─────────────────────────────────────────────────────┐
│          Frontend Renderer (React)                   │
│     /frontend-renderer/src                           │
│                                                      │
│  Responsibilities:                                   │
│  - Read projection data                              │
│  - Render components                                 │
│  - Dispatch actions                                  │
│                                                      │
│  Forbidden:                                          │
│  - Business logic                                    │
│  - State management                                  │
│  - AI reasoning                                      │
└─────────────────────────────────────────────────────┘
              ↑ (import only from @runtime)
              
┌─────────────────────────────────────────────────────┐
│         Runtime OS (Reality Source)                  │
│     /runtime-os/src                                  │
│                                                      │
│  Contains:                                           │
│  - State management                                  │
│  - Action engine                                     │
│  - Cognition systems                                 │
│  - Evolution systems                                 │
│  - World model                                       │
│  - Memory systems                                    │
│                                                      │
│  Structure:                                          │
│  /runtime/          → Core runtime                   │
│  /runtime-engine/   → AI engines                     │
│  /state/            → State definitions              │
│  /actions/          → Action handlers                │
│  /projection/       → Projection tree                │
└─────────────────────────────────────────────────────┘
```

---

## 📂 Directory Rules (STRICT)

### ✅ Only 2 Top-Level System Folders Allowed

```
/www/wwwroot/core
├── runtime-os/           ← AI Native OS core
├── frontend-renderer/    ← React projection layer
├── runtime-logs/         ← Change logs (read-only)
├── AI_RULES/             ← Governance (read-only)
└── (config files)
```

### ❌ Forbidden Folders

```
NEVER create:
- /frontend-v2
- /frontend-new
- /src-copy
- /runtime-v2
- /runtime-backup
- /temp
- /experimental
- /new-*
- /backup-*
- /old-*
- /test-*
```

If you see these → Delete them immediately.

---

## 🚫 Core Rules

### Rule 1: Single Frontend
```
✅ /frontend-renderer/src
❌ Any other frontend folder
```

### Rule 2: Single Runtime
```
✅ /runtime-os/src
❌ Any other runtime folder
```

### Rule 3: State Lives in Runtime Only
```
❌ useState for business logic
❌ Multiple state systems
✅ State in /runtime-os/src/state/

Allowed useState:
- hover
- modal visibility
- animation
- local UI transitions
```

### Rule 4: One-Way Dependencies
```
✅ Frontend imports from Runtime
❌ Runtime imports from Frontend
```

### Rule 5: No Silent Changes
```
❌ Modify files without logging
✅ Create RUNTIME_LOG for all changes
```

### Rule 6: Action-Driven State
```
❌ Direct state mutation
✅ dispatch(action) always
```

---

## 🔧 Before You Code

### Checklist (15 min)

```
[ ] Read all 4 AI_RULES files
[ ] Understand the architecture
[ ] Check existing modules (don't duplicate)
[ ] Run: npm run ai:scan
[ ] Understand what you're building
[ ] Plan where code will go (runtime vs frontend)
```

### Quick Scan Command

```bash
npm run ai:scan
```

This checks:
- ✅ No forbidden folders
- ✅ No duplicate frontend/runtime
- ✅ Clean structure

---

## 💻 Development Flow

### 1. Understand Existing Code
```bash
# Find all actions
find /runtime-os/src -name "action-*.ts"

# Find all states
find /runtime-os/src -name "state-*.ts"

# Find all components
find /frontend-renderer/src -name "*.tsx"

# Reuse existing code first!
```

### 2. Plan Changes
```
Define:
1. What state will change?
2. What actions are needed?
3. What UI needs to render?
4. Where does each piece go?
```

### 3. Implement in Order
```
Step 1: Add state in /runtime-os/src/state/
Step 2: Add actions in /runtime-os/src/actions/
Step 3: Add projections in /runtime-os/src/projection/
Step 4: Add UI in /frontend-renderer/src/
```

### 4. Document Changes
```
Create: /runtime-logs/RUNTIME_LOG_XXX.md

Include:
- Files changed
- Folders created
- State changes
- Action changes
- Breaking changes
- Migration notes
```

---

## 📋 Naming Conventions

All file names MUST follow this:

| Prefix | Meaning | Example |
|--------|---------|---------|
| `action-` | Action handlers | `action-publish.ts` |
| `state-` | State definitions | `state-schema.ts` |
| `projection-` | Projection tree | `projection-ui.ts` |
| `cognition-` | AI reasoning | `cognition-engine.ts` |
| `evolution-` | Evolution systems | `evolution-core.ts` |

---

## ✅ Success Criteria

After your coding session:

```
[ ] Only 2 layers modified (runtime-os or frontend-renderer)
[ ] No new random folders created
[ ] All imports use aliases (@/, @runtime/)
[ ] No duplicate code
[ ] Business logic in runtime-os only
[ ] UI in frontend-renderer only
[ ] useState only for UI temp state
[ ] RUNTIME_LOG created
[ ] npm run ai:scan passes
[ ] npm run lint passes
[ ] npm run build succeeds
```

---

## 🚨 If You're Stuck

**DO NOT GUESS. DO NOT HACK.**

1. **STOP** — Stop making changes
2. **DOCUMENT** — Write what you were trying
3. **LOG** — Create RUNTIME_LOG explaining the problem
4. **WAIT** — Ask for guidance

---

## 🔗 Import Rules

### Frontend Layer Imports

```javascript
// ✅ CORRECT
import { Component } from "@/components/X"
import { helper } from "@/lib/utils"
import runtime from "@runtime/runtime-core"
import kernel from "@runtime-kernel/core"

// ❌ WRONG
import from "../../../runtime-os/src"
import from "../../src/components"
import from "../../../../../"
```

### Runtime Layer Imports

```javascript
// ✅ CORRECT
import { action } from "./action-X"
import state from "./state-Y"
import { helper } from "./utils"

// ❌ WRONG
import Frontend from "@/components"  // ← No!
import React from "react"  // ← No UI in runtime!
```

---

## 📁 File Structure Explanation

### /runtime-os/src/

```
/runtime-os/src/
├── /runtime/                    ← Core runtime
│   ├── runtime-core.ts
│   ├── runtime-dispatcher.ts
│   └── ...
├── /runtime-engine/             ← AI engines
│   ├── /actions/               ← All action handlers
│   │   └── action-*.ts
│   ├── /ai/                    ← AI systems
│   ├── /core/                  ← Conscious systems
│   ├── /cognition/             ← Reasoning
│   └── ...
├── /state/                      ← State definitions
│   └── state-*.ts
├── /projection/                 ← Projection tree
│   └── projection-*.ts
└── /types/                      ← Type definitions
```

### /frontend-renderer/src/

```
/frontend-renderer/src/
├── /components/                 ← Pure projection units
│   ├── Component1.tsx
│   ├── Component2.tsx
│   └── ...
├── /lib/                        ← Utility functions
│   └── utils.ts
├── /data/                       ← Frontend data
│   └── templates.ts
├── App.tsx                      ← Main component
├── main.tsx                     ← Entry point
└── types.ts                     ← Type definitions
```

---

## 🎯 Most Common Mistakes

### ❌ Mistake 1: Creating frontend-v2
```javascript
// WRONG: NEVER do this
mkdir /www/wwwroot/core/frontend-v2
```

### ❌ Mistake 2: useState for Business State
```javascript
// WRONG
const [schema, setSchema] = useState(initialSchema)

// RIGHT
const schema = runtime.getProjection('schema')
```

### ❌ Mistake 3: Relative Path Imports
```javascript
// WRONG
import X from "../../../src/components/X"

// RIGHT
import X from "@/components/X"
```

### ❌ Mistake 4: Direct State Mutation
```javascript
// WRONG
store.messages.push(msg)

// RIGHT
dispatch({
  type: "ADD_MESSAGE",
  payload: msg
})
```

### ❌ Mistake 5: Forgetting to Log
```javascript
// WRONG: Change code → push → nobody knows

// RIGHT: 
// 1. Change code
// 2. Create RUNTIME_LOG_XXX.md
// 3. Document everything
// 4. Push with log reference
```

---

## 🏁 Your First 20 Minutes

1. **Minutes 0-5**: Read these 4 files:
   - /AI_RULES/00_SYSTEM.md
   - /AI_RULES/07_FORBIDDEN.md
   - /AI_RULES/09_AGENT_WORKFLOW.md
   - /AI_RULES/10_RUNTIME_LOG_PROTOCOL.md

2. **Minutes 5-10**: Scan project
   ```bash
   npm run ai:scan
   ls -la /runtime-os/src
   ls -la /frontend-renderer/src
   ```

3. **Minutes 10-15**: Understand existing code
   ```bash
   grep -r "action-" /runtime-os/src
   grep -r "state-" /runtime-os/src
   ```

4. **Minutes 15-20**: Plan your work
   - What will change?
   - Where does it go?
   - What log will you create?

Then: Start coding with confidence.

---

## 🔴 FINAL RULE

**Architecture violations are not errors. They are architecture corruption.**

If you break the rules:
- Project becomes unmaintainable
- Multiple AI agents get confused
- Codebase fractures
- System fails

**Don't do that.**

---

## 📞 Need Help?

Before asking:

1. ✅ Read all 4 AI_RULES files
2. ✅ Check existing modules
3. ✅ Review RUNTIME_LOG_XXX.md examples
4. ✅ Review this file again

If still stuck:
- Create RUNTIME_LOG with your question
- Document your thinking
- Ask for guidance

---

**Welcome to the AI Native Runtime OS.**

**Let's build it together.**

Last Updated: 2026年5月22日
Status: 🟢 READY
