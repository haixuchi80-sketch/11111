#!/bin/bash

# AI SCAN SCRIPT
# Detects architecture violations and AI governance issues

echo "=========================================="
echo "AI Architecture Scan"
echo "=========================================="
echo ""

ERRORS=0
WARNINGS=0

# Color codes
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

echo "📋 Checking directory structure..."

# Check for forbidden frontend folders
echo ""
echo "Checking for duplicate frontend folders..."
FRONTEND_COUNT=$(find . -maxdepth 1 -type d \( -name "frontend-*" -o -name "*frontend*" \) ! -name "frontend-renderer" | wc -l)
if [ "$FRONTEND_COUNT" -gt 0 ]; then
    echo -e "${RED}✗ ERROR: Found duplicate frontend folder(s)${NC}"
    find . -maxdepth 1 -type d \( -name "frontend-*" -o -name "*frontend*" \) ! -name "frontend-renderer"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✓ No duplicate frontend folders${NC}"
fi

# Check for forbidden runtime folders
echo ""
echo "Checking for duplicate runtime folders..."
RUNTIME_COUNT=$(find . -maxdepth 1 -type d \( -name "runtime-*" -o -name "*runtime*" \) ! -name "runtime-os" ! -name "runtime-logs" | wc -l)
if [ "$RUNTIME_COUNT" -gt 0 ]; then
    echo -e "${RED}✗ ERROR: Found duplicate runtime folder(s)${NC}"
    find . -maxdepth 1 -type d \( -name "runtime-*" -o -name "*runtime*" \) ! -name "runtime-os" ! -name "runtime-logs"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✓ No duplicate runtime folders${NC}"
fi

# Check for forbidden root src
echo ""
echo "Checking for forbidden root /src..."
if [ -d "./src" ]; then
    echo -e "${RED}✗ ERROR: Root /src directory found (should be in /frontend-renderer)${NC}"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✓ No root /src (correct)${NC}"
fi

# Check for other forbidden patterns
echo ""
echo "Checking for forbidden folder patterns..."
FORBIDDEN=$(find . -maxdepth 1 -type d \( -name "*-v2" -o -name "*-new" -o -name "*-backup" -o -name "*-copy" -o -name "temp" -o -name "experimental" -o -name "test" \) 2>/dev/null)
if [ ! -z "$FORBIDDEN" ]; then
    echo -e "${RED}✗ ERROR: Found forbidden folder patterns:${NC}"
    echo "$FORBIDDEN"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✓ No forbidden folder patterns${NC}"
fi

# Check for useState misuse
echo ""
echo "🔍 Checking for useState business state pollution..."
if grep -r "useState.*schema\|useState.*messages\|useState.*history\|useState.*state\|useState.*data.*=.*\[\]" frontend-renderer/src --include="*.tsx" --include="*.ts" 2>/dev/null | grep -v "hover\|modal\|animation\|ui\|temp\|visible\|open\|show\|expanded" | head -5; then
    echo -e "${YELLOW}⚠ WARNING: Potential useState misuse detected${NC}"
    echo "   Note: If these are hover/modal/animation states, this is OK"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}✓ useState usage looks clean${NC}"
fi

# Check for relative path imports
echo ""
echo "🔗 Checking for chaotic relative imports..."
RELATIVE=$(grep -r "from.*\.\.\/" frontend-renderer/src --include="*.tsx" --include="*.ts" 2>/dev/null | grep -v "node_modules" | head -5)
if [ ! -z "$RELATIVE" ]; then
    echo -e "${YELLOW}⚠ WARNING: Relative imports detected (use aliases)${NC}"
    echo "$RELATIVE" | head -3
    echo "   Recommended: Use @/, @runtime/, @runtime-kernel/"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}✓ No problematic relative imports${NC}"
fi

# Check for old directory names
echo ""
echo "🚫 Checking for old directory references..."
OLD_REFS=$(grep -r "Omni-Existence-Runtime-core" . --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.json" 2>/dev/null | grep -v node_modules)
if [ ! -z "$OLD_REFS" ]; then
    echo -e "${RED}✗ ERROR: Old directory name 'Omni-Existence-Runtime-core' found${NC}"
    echo "$OLD_REFS" | head -3
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✓ No old directory references${NC}"
fi

# Check directory structure
echo ""
echo "📁 Checking required directories..."

REQUIRED_DIRS=(
    "runtime-os"
    "frontend-renderer"
    "runtime-logs"
    "AI_RULES"
)

for dir in "${REQUIRED_DIRS[@]}"; do
    if [ -d "./$dir" ]; then
        echo -e "${GREEN}✓ $dir exists${NC}"
    else
        echo -e "${RED}✗ ERROR: $dir missing${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check for AI_RULES files
echo ""
echo "📜 Checking AI_RULES files..."

RULES_FILES=(
    "AI_RULES/00_SYSTEM.md"
    "AI_RULES/07_FORBIDDEN.md"
    "AI_RULES/09_AGENT_WORKFLOW.md"
    "AI_RULES/10_RUNTIME_LOG_PROTOCOL.md"
)

for file in "${RULES_FILES[@]}"; do
    if [ -f "./$file" ]; then
        echo -e "${GREEN}✓ $file exists${NC}"
    else
        echo -e "${RED}✗ ERROR: $file missing${NC}"
        ERRORS=$((ERRORS + 1))
    fi
done

# Check for entry files
echo ""
echo "📍 Checking entry files..."

ENTRY_FILES=(
    "AGENTS.md"
    "CLAUDE.md"
    "GPT.md"
    ".cursorrules"
)

for file in "${ENTRY_FILES[@]}"; do
    if [ -f "./$file" ]; then
        echo -e "${GREEN}✓ $file exists${NC}"
    else
        echo -e "${YELLOW}⚠ WARNING: $file missing${NC}"
        WARNINGS=$((WARNINGS + 1))
    fi
done

# Summary
echo ""
echo "=========================================="
echo "📊 Scan Summary"
echo "=========================================="

if [ "$ERRORS" -eq 0 ]; then
    echo -e "${GREEN}✓ PASSED: No architecture violations${NC}"
else
    echo -e "${RED}✗ FAILED: $ERRORS critical error(s)${NC}"
fi

if [ "$WARNINGS" -gt 0 ]; then
    echo -e "${YELLOW}⚠ WARNINGS: $WARNINGS warning(s)${NC}"
fi

echo ""
echo "Next steps:"
echo "- Verify no forbidden folders exist"
echo "- Fix any relative imports"
echo "- Run: npm run lint"
echo "- Run: npm run build"
echo ""

if [ "$ERRORS" -gt 0 ]; then
    exit 1
else
    exit 0
fi
