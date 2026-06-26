# Research: TODO-LIST App

**Feature**: 001-todo-list-app
**Date**: 2026-06-25
**Constraint**: Zero npm dependencies — HTML + CSS + JavaScript only.

---

## Decision 1: Tech Stack — Zero Dependencies

**Decision**: Pure HTML5 + CSS3 + Vanilla JavaScript (ES2022+). No npm, no
build tool, no framework of any kind.

**Rationale**:
- User explicitly requires minimum dependencies ("HTML, JavaScript, CSS").
- A TODO-LIST app with localStorage persistence has no technical need for a
  framework or bundler.
- Zero dependencies = zero supply-chain risk, zero setup friction (no
  `npm install`), and maximum longevity (no breaking dependency upgrades).
- Aligns strongly with Constitution Principle V (Simplicity & YAGNI) and
  Principle I (justified dependencies — zero justified here).

**Alternatives considered**:
- Vite + Vitest: Ruled out by user constraint.
- React/Vue: Ruled out by user constraint and unnecessary complexity.
- CDN-loaded libraries (e.g., Alpine.js via CDN): Still a dependency —
  ruled out per the spirit of the constraint.

---

## Decision 2: JavaScript Module System

**Decision**: Native ES modules (`<script type="module">`) with relative
import paths.

**Rationale**:
- ES modules are supported natively in all target browsers (Chrome 61+,
  Firefox 60+, Safari 10.1+, Edge 16+) — no transpilation needed.
- Enables clean `import`/`export` between files without a bundler.
- `<script type="module">` automatically defers execution, which is the
  correct behavior for DOM-interactive scripts.

**Constraint**: ES modules require an HTTP origin (not `file://`) due to
browser CORS policy. Opening `index.html` directly via `file://` will fail.
**Solution**: Start any single-line HTTP server (see quickstart.md):
```bash
python -m http.server 8080
# or
npx serve .   # only if npm is available; not required
```

---

## Decision 3: Persistence — localStorage

**Decision**: `localStorage` API (browser built-in, zero deps).

**Rationale**: Same as in previous analysis — synchronous, fast (<5ms),
sufficient capacity (~5MB) for thousands of tasks, no server needed.

**New consideration (zero-deps context)**: With no IndexedDB library,
localStorage is the only viable zero-dependency persistence option.
IndexedDB raw API is complex and asynchronous; not justified for this scope.

---

## Decision 4: Testing — Custom Minimal Runner

**Decision**: A custom test runner (~20 lines of pure JS) that runs tests
in a dedicated `tests/index.html` opened in the browser.

**Design**:
```javascript
// tests/runner.js
let passed = 0, failed = 0;
export function test(name, fn) {
  try { fn(); passed++; log('✅', name); }
  catch(e) { failed++; log('❌', name + ': ' + e.message); }
}
export function assert(condition, msg) {
  if (!condition) throw new Error(msg ?? 'Assertion failed');
}
export function assertEqual(a, b) {
  if (a !== b) throw new Error(`Expected "${b}", got "${a}"`);
}
export function summary() {
  log(`\n${passed} passed, ${failed} failed`);
}
function log(icon, msg) {
  const p = document.createElement('p');
  p.textContent = (icon ?? '') + ' ' + (msg ?? '');
  document.body.appendChild(p);
  console.log(p.textContent);
}
```

**Rationale**: Test-first discipline (Constitution Principle II) is preserved.
Tests are written as importable JS modules and run in-browser. Visual output
in the browser window and console. No CLI, no reporter, no coverage tool.

**Trade-off acknowledged**: No automated coverage measurement. Coverage
discipline enforced by code review: every exported function in `models/` and
`services/` must have at least one passing test case.

**Alternatives considered**:
- Vitest / Jest: Ruled out by zero-deps constraint.
- No tests at all: Ruled out by Constitution Principle II.

---

## Decision 5: Styling — Plain CSS with Custom Properties

**Decision**: Plain CSS split into two files:
- `css/tokens.css` — design system variables (colors, spacing, typography)
- `css/styles.css` — component and layout styles; imports `tokens.css`

**Design token approach** (all via CSS custom properties):
```css
:root {
  --color-accent: #4f46e5;       /* indigo-600 */
  --color-danger: #dc2626;       /* red-600 */
  --color-overdue-bg: #fef2f2;   /* red-50 */
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
  --color-surface: #ffffff;
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;
  --radius: 6px;
  --font-sans: system-ui, -apple-system, sans-serif;
}
```

**Rationale**: System font stack → zero network requests; CSS variables →
consistent design system satisfying Constitution Principle III; no framework
overhead.

---

## Decision 6: ID Generation

**Decision**: `crypto.randomUUID()` (browser built-in, zero deps).

**Rationale**: Available in all target browsers (Chrome 92+, Firefox 95+,
Safari 15.4+). Generates RFC 4122-compliant UUIDs. No external UUID library
needed.

---

## Decision 7: Project Structure

**Decision**: Flat root with `css/`, `js/`, `tests/` directories. No `src/`
wrapper.

**Rationale**: With no build step, a `src/` directory adds no value — files
are served directly. Flat structure is simpler to navigate in a file browser
and clearer when opened via `file://` (for debugging) or HTTP server.
