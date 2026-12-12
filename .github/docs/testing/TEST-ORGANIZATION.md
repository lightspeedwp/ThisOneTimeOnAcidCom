# Test Organization Guidelines

Comprehensive rules for consistent test placement and structure across ThisOneTimeOnAcidCom.

## 🚀 Quick Start: Where Does My Test Go?

Use this decision tree to place your test in <1 minute:

1. **Is it a utility/helper script test?** (e.g., `skill-catalog-scanner.ts`)
   - ✅ YES → Place alongside source: `scripts/name.test.ts`
   - ❌ NO → Continue to step 2

2. **Is it testing a React component?**
   - ✅ YES → Place in: `tests/unit/components/ComponentName.spec.tsx`
   - ❌ NO → Continue to step 3

3. **Is it testing a custom hook?**
   - ✅ YES → Place in: `tests/unit/hooks/hookName.spec.ts`
   - ❌ NO → Continue to step 4

4. **Is it an end-to-end (E2E) flow?** (Playwright)
   - ✅ YES → Place in: `tests/e2e/featureName.e2e.ts`
   - ❌ NO → Continue to step 5

5. **Is it testing utility functions?**
   - ✅ YES → Place in: `tests/unit/utils/utilName.spec.ts`
   - ❌ NO → Check "When to Deviate" section

## 📍 Test Placement Rules

| Test Type | Location | File Naming | Test Runner | Example |
|-----------|----------|-------------|-------------|---------|
| **Utility/Script Unit Tests** | Alongside source (scripts/) | `{name}.test.ts` | Vitest | `skill-catalog-scanner.test.ts` |
| **Component Unit Tests** | `tests/unit/components/` | `{Component}.spec.tsx` | Vitest | `Navigation.spec.tsx` |
| **Hook Unit Tests** | `tests/unit/hooks/` | `use{Hook}.spec.ts` | Vitest | `useNavigation.spec.ts` |
| **Utility Function Tests** | `tests/unit/utils/` | `{util}.spec.ts` | Vitest | `formatDate.spec.ts` |
| **Integration Tests** | `tests/integration/` | `{feature}.spec.ts` | Vitest | `auth-flow.spec.ts` |
| **E2E Tests** | `tests/e2e/` | `{feature}.e2e.ts` | Playwright | `book-navigation.e2e.ts` |
| **Performance Tests** | `tests/performance/` | `{metric}.perf.ts` | Vitest | `carousel.perf.ts` |
| **Accessibility Tests** | `tests/a11y/` | `{Component}.a11y.ts` | Vitest + Playwright | `Navigation.a11y.ts` |

## 📁 Recommended Folder Structure

```
tests/
├── unit/
│   ├── components/     # React component unit tests
│   │   ├── Navigation.spec.tsx
│   │   ├── Button.spec.tsx
│   │   └── ...
│   ├── hooks/          # Custom hook unit tests
│   │   ├── useNavigation.spec.ts
│   │   ├── useTheme.spec.ts
│   │   └── ...
│   └── utils/          # Utility function unit tests
│       ├── formatDate.spec.ts
│       ├── parseQuery.spec.ts
│       └── ...
├── integration/        # Cross-module integration tests
│   ├── auth-flow.spec.ts
│   ├── checkout-flow.spec.ts
│   └── ...
├── e2e/                # Playwright end-to-end tests
│   ├── book-navigation.e2e.ts
│   ├── user-journey.e2e.ts
│   └── ...
├── a11y/               # Accessibility-specific tests
│   ├── Navigation.a11y.ts
│   ├── Forms.a11y.ts
│   └── ...
├── performance/        # Performance regression tests
│   ├── carousel.perf.ts
│   ├── image-lazy-load.perf.ts
│   └── ...
├── fixtures/           # Shared test fixtures & mocks
│   ├── mockUsers.ts
│   ├── mockApi.ts
│   ├── factories/       # Test data factories
│   └── ...
└── __deprecated__/     # Old tests during migration
    └── ...

scripts/                # Utility scripts folder
├── skill-catalog-scanner.ts
└── skill-catalog-scanner.test.ts   # ⚠️ Test alongside source
```

## 📝 Naming Conventions

### File Naming

- **Unit Tests:** `{name}.spec.{tsx|ts}` or `{name}.test.ts`
  - Use `.spec` for components/hooks (clear separation)
  - Use `.test` for utility scripts (tightly coupled)

- **E2E Tests:** `{feature}.e2e.ts` (Playwright)
  - Always ends with `.e2e.ts` to identify as E2E

- **Performance Tests:** `{metric}.perf.ts`
  - Always ends with `.perf.ts` for clarity

- **Accessibility Tests:** `{Component}.a11y.ts`
  - Always ends with `.a11y.ts` (a11y = accessibility)

### Test Suite Naming

- Use clear, descriptive test names: `describe('ComponentName', () => { ... })`
- Organize by feature: `describe('Navigation Drawer', () => { ... })`
- Use semantic assertions: `it('should render with WCAG compliance')`

## ✅ Concrete Examples (10+ Scenarios)

### Scenario 1: Utility Script Test

**Correct Placement: Alongside Source**
```
scripts/skill-catalog-scanner.test.ts
```
(next to `scripts/skill-catalog-scanner.ts`)

Why: Utility scripts are self-contained and benefit from co-location with their source.

**❌ Wrong Placement**
```
tests/unit/scripts/skill-catalog-scanner.test.ts
```
Why: Separates the test from its tightly coupled source code.

### Scenario 2: React Component Test

**✅ Correct Placement**
```
tests/unit/components/Navigation.spec.tsx
```
Why: Components are UI-focused and benefit from centralized testing in a dedicated folder.

**❌ Wrong Placement**
```
src/components/Navigation.spec.tsx
```
Why: Mixes source and test files, making src/ harder to navigate.

### Scenario 3: Custom Hook Test

**✅ Correct Placement**
```
tests/unit/hooks/useNavigation.spec.ts
```
Why: Hooks are centralized in one place, separate from components that use them.

### Scenario 4: Utility Function Test

**✅ Correct Placement**
```
tests/unit/utils/formatDate.spec.ts
```
Why: Utility functions are tested in isolation, grouped by domain.

### Scenario 5: E2E User Flow Test

**✅ Correct Placement**
```
tests/e2e/book-checkout.e2e.ts
```
Why: E2E tests simulate real user journeys and belong in a dedicated folder.

### Scenario 6: Integration Test

**✅ Correct Placement**
```
tests/integration/auth-with-db.spec.ts
```
Why: Tests spanning multiple modules live in integration/ for discoverability.

### Scenario 7: Accessibility Test

**✅ Correct Placement**
```
tests/a11y/Navigation.a11y.ts
```
Why: WCAG compliance is non-functional and deserves its own suite.

### Scenario 8: Performance Regression Test

**✅ Correct Placement**
```
tests/performance/carousel.perf.ts
```
Why: Performance metrics are domain-specific and belong in a dedicated folder.

### Scenario 9: Mocks & Fixtures

**✅ Correct Placement**
```
tests/fixtures/mockUsers.ts
tests/fixtures/factories/UserFactory.ts
```
Why: Reusable test data lives in one place, organized by type (mocks vs. factories).

### Scenario 10: Large Test Suite with Subfolders

**✅ Correct Placement (Multi-Feature Organization)**
```
tests/unit/components/checkout/
├── CheckoutCart.spec.tsx
├── CheckoutPayment.spec.tsx
└── CheckoutConfirmation.spec.tsx
```
Why: When a feature has many components, group them in a subfolder by domain.

## ⚠️ When to Deviate from These Rules

### Monorepo Packages

If the project evolves into a monorepo with multiple packages:

```
packages/core/tests/
packages/ui/tests/
packages/api/tests/
```

### Shared Fixtures

Test data that's reused across multiple test files always lives in `tests/fixtures/` (never duplicated).

### Large Feature Test Suites

For features with many tests (>10 test files), organize by feature name:

```
tests/unit/components/checkout/
├── Cart.spec.tsx
├── Payment.spec.tsx
├── Confirmation.spec.tsx
└── __mocks__/
    └── checkoutApi.ts
```

### Deprecated Tests

During large refactors, keep old tests temporarily in `tests/__deprecated__/` during migration, then remove entirely.

## ✓ Implementation Checklist

- ☐ Read TEST-ORGANIZATION.md before writing any test
- ☐ Use the decision tree to determine the correct location
- ☐ Follow the naming convention for your test type
- ☐ Place the test in the appropriate folder
- ☐ Run `npm test` to verify placement works
- ☐ Ensure test file runs with the correct test runner (Vitest or Playwright)
- ☐ Group related tests in logical `describe` blocks
- ☐ Use meaningful test names that describe the behavior
- ☐ Document any deviations from these rules in PR comments
- ☐ Update this guide if you encounter a new scenario

## Key Principles

1. **Tight coupling → Alongside source:** Utility scripts that are self-contained benefit from co-location
2. **UI/Component testing → tests/unit/components/:** Components are tested together for discoverability
3. **E2E testing → tests/e2e/:** User flows belong in a dedicated folder
4. **Special testing (A11y, Performance) → Dedicated folders:** Non-functional testing gets its own home
5. **Shared fixtures → tests/fixtures/:** Never duplicate test data
6. **Future-proof → Document deviations:** If you deviate, explain why in PR comments

## Running Tests by Type

```bash
# Run all tests
npm test

# Run only unit tests
npm test tests/unit/

# Run only component tests
npm test tests/unit/components/

# Run only E2E tests
npm test tests/e2e/

# Run only accessibility tests
npm test tests/a11y/

# Run script tests
npm test scripts/

# Run with coverage
npm test -- --coverage
```

---

**Document Version:** 1.0  
**Last Updated:** 2026-12-11  
**Maintained by:** Development Team  
**Related Documents:** CLAUDE.md, Contributing Guidelines
