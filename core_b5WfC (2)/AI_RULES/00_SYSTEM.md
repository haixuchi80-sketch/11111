# SYSTEM IDENTITY

## Project Type

**AI Native Runtime Operating System**

This is NOT a typical React project.
This is NOT a CMS or page builder.
This is NOT a commerce platform.

## Core Architecture

```
Runtime OS (唯一现实源)
    ↓
Projection Engine (投影引擎)
    ↓
Projection Tree (投影树)
    ↓
Frontend Renderer (投影渲染层)
    ↓
User Interface
```

## Critical Truth

**The frontend is NOT the source of truth.**

- Runtime OS is the ONLY source of reality
- Frontend only renders projections
- All state changes flow from Runtime
- All logic lives in Runtime

## System Layers

### Layer 1: Runtime OS (`/runtime-os/src`)

**Responsibilities** (ONLY):
- Reality State management
- Cognition engine
- Memory systems
- Evolution systems
- Goal systems
- World model
- Action engine
- Temporal state
- Simulation
- Conscious loop

### Layer 2: Frontend Renderer (`/frontend-renderer/src`)

**Responsibilities** (ONLY):
- Read projection data
- Render UI components
- Dispatch actions
- Listen to state changes
- Display reality

**Forbidden responsibilities**:
- Managing core state
- Business logic
- World model
- Cognition
- Evolution
- AI reasoning

## Principle

**Single direction dependency**:

```
Frontend → Runtime (✅ allowed)
Runtime → Frontend (❌ forbidden)
```

## Authority

This architecture is governed by:

- Sovereign Law 212 (Main Architecture)
- Task 213 (Implementation)
- AI Development Control System (This)

**This architecture CANNOT be changed without explicit approval.**

---

Last Updated: 2026年5月22日
System Authority Level: 🔴 CRITICAL
