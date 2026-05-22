# RUNTIME LOG PROTOCOL

## Mandatory

**Every development session MUST create:**
/runtime-logs/RUNTIME_LOG_XXX.md

No exceptions.
No workarounds.
No silent modifications.

## Naming Convention

```
RUNTIME_LOG_001.md  (first log)
RUNTIME_LOG_002.md  (second log)
RUNTIME_LOG_003.md  (third log)
...
```

**Rule**: Always increment the number.

## Template

```markdown
# RUNTIME_LOG_XXX

## Session Info
- **Date**: YYYY年M月D日
- **Agent**: [Claude / GPT / Cursor / Human]
- **Duration**: Xh Xm
- **Task**: Brief description

## Architecture Impact
- [ ] None (minor fixes only)
- [ ] Minor (small features)
- [ ] Medium (new modules)
- [ ] Major (layer changes)

## Files Changed
List all modified files with brief explanation

## Folders Created
If any new folders, explain why and what they contain

## State Changes
### Added States
- state-name.ts — Description

### Modified States
- state-name.ts — Description

## Action Changes
### Added Actions
- action-name.ts — Description

## Breaking Changes
If any breaking changes, document clearly:
- What changed
- Impact on existing code
- Migration steps

## Testing
- [x] Unit tests pass
- [x] No TypeScript errors
- [x] npm run lint passes
- [x] npm run build succeeds

## Validation
- [x] No duplicate code
- [x] No forbidden patterns
- [x] Correct layer separation
- [x] npm run ai:scan passed
```

## Enforcement

**If no RUNTIME_LOG is created**:
❌ Changes cannot be merged
❌ Architecture integrity compromised
❌ Future agents confused

**This is non-negotiable.**

---
Last Updated: 2026年5月22日
Enforcement Level: 🔴 ABSOLUTE
