# AGENT WORKFLOW

## Before ANY Coding Session

Every AI agent MUST follow this protocol:

### Step 1: Read System Rules (5 min)
READ IN ORDER:
1. /AI_RULES/00_SYSTEM.md
2. /AI_RULES/07_FORBIDDEN.md
3. /AI_RULES/10_RUNTIME_LOG_PROTOCOL.md
4. This file

### Step 2: Scan Project Structure (3 min)
```bash
npm run ai:scan
```

Check:
- ✅ Only TWO top-level layers exist
- ✅ No duplicate frontend or runtime
- ✅ No forbidden folders
- ✅ Clean architecture

### Step 3: Analyze Existing Systems (5 min)
```bash
find /runtime-os/src -name "action-*.ts"
find /runtime-os/src -name "state-*.ts"
find /runtime-os/src -name "projection-*.ts"
```

**Rule**: ALWAYS reuse existing modules first.

### Step 4: Development Checklist

#### For Runtime Changes
- [ ] Is this in /runtime-os/src/?
- [ ] Naming convention followed?
- [ ] Reused existing modules?
- [ ] State in /runtime-os/src/state/?
- [ ] Actions in /runtime-os/src/actions/?

#### For Frontend Changes
- [ ] Is this in /frontend-renderer/src/?
- [ ] Pure Projection Unit?
- [ ] Only reads @runtime data?
- [ ] Only dispatches @runtime actions?
- [ ] No useState for business state?

### Step 5: Logging
After EVERY session:
CREATE: /runtime-logs/RUNTIME_LOG_XXX.md
INCLUDE:
- Files changed
- Folders created
- Architecture impact
- Breaking changes
- Migration notes

---
Last Updated: 2026年5月22日
Severity Level: 🔴 MANDATORY
