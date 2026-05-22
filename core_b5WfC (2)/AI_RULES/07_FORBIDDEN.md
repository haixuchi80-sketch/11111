# FORBIDDEN

## Core Principle

**AI MUST NEVER violate the single source of truth.**

## Strictly Forbidden

### ❌ Frontend Multiplication
- create frontend-v2, frontend-new, frontend-backup
- create new-frontend, src-copy, src-v2, src-backup
- copy /frontend-renderer

**ONLY allowed**: /frontend-renderer

### ❌ Runtime Multiplication
- create runtime-v2, runtime-new, runtime-backup
- create new-runtime, alternative-runtime
- duplicate runtime-os

**ONLY allowed**: /runtime-os

### ❌ State System Duplication
- create duplicate stores or parallel state systems
- create useState for business logic
- create alternative action systems or state management

**ONLY allowed**: /runtime-os/src/state/, /runtime-os/src/actions/

### ❌ Direct State Modification
FORBIDDEN: Direct mutations like runtimeState.messages = []
**ONLY allowed**: dispatch({ type: "ACTION" })

---
Last Updated: 2026年5月22日
Enforcement Level: 🔴 MAXIMUM
