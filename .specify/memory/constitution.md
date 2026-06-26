<!--
## Sync Impact Report
- Version change: N/A (initial template) → 1.0.0
- Modified principles: None (initial constitution — all principles are new)
- Added sections:
  - Core Principles (5): Code Quality & Maintainability, Test-First Development,
    User Experience Consistency, Performance Requirements, Simplicity & YAGNI
  - Technical Decision Guidelines
  - Development Workflow
  - Governance
- Removed sections: None (initial)
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ aligned (Constitution Check gate already
    references the constitution file dynamically)
  - .specify/templates/spec-template.md ✅ aligned (Success Criteria covers performance
    and UX; User Scenarios covers test-first requirements)
  - .specify/templates/tasks-template.md ✅ aligned (test tasks ordered before
    implementation tasks per Test-First principle)
- Deferred TODOs: None
-->

# TODO-LIST Constitution

## Core Principles

### I. Code Quality & Maintainability

Every function or component MUST have a single, well-defined responsibility.
Code MUST pass linting and formatting checks before being merged. Duplication
MUST be eliminated through abstraction only when the same logic appears in
three or more independent places. Each new dependency MUST be justified with
a documented rationale. Code MUST be self-documenting through meaningful
naming; inline comments are reserved for non-obvious invariants or
bug-specific workarounds only.

**Technical decision guide**: When two solutions exist, the one that is
easier to read, test, and modify MUST be preferred, even at a minor
performance cost. Complexity that cannot be justified in the plan's
Complexity Tracking table is a constitutional violation.

### II. Test-First Development (NON-NEGOTIABLE)

Tests MUST be written before implementation code (Red-Green-Refactor cycle
strictly enforced). No feature is "done" until tests cover both the happy
path and all documented edge cases. Unit test coverage MUST remain above 80%
for all new modules. Integration tests MUST cover every acceptance scenario
defined in the feature spec. Tests MUST fail before implementation begins —
a passing test written after the fact is not evidence of quality.

**Technical decision guide**: If a design choice makes testing difficult,
the design MUST be revised before implementation proceeds. Testability is a
first-class architectural constraint, not a post-implementation concern.
Mocking is acceptable only at system boundaries (external APIs, storage);
mocking internal modules requires explicit justification.

### III. User Experience Consistency

All UI components MUST adhere to a consistent design system (colors,
spacing, typography, interactive states). Similar actions MUST always
produce similar outcomes — predictability is non-negotiable. Every user
action MUST receive visible feedback within 100ms. Error messages MUST be
written in plain language and MUST include a concrete suggested correction.
Destructive actions (deletion, bulk changes) MUST require explicit user
confirmation before execution. All interactive elements MUST meet WCAG 2.1
AA accessibility standards.

**Technical decision guide**: When evaluating UI libraries or patterns,
UX consistency and accessibility compliance MUST be primary selection
criteria. Custom UI components are only acceptable when the existing design
system cannot satisfy the requirement and the gap is documented in the spec.

### IV. Performance Requirements

Initial page load MUST complete within 2 seconds on a standard broadband
connection (≥10 Mbps). Task CRUD operations (create, update, delete) MUST
reflect in the UI within 200ms under normal operating conditions. The
application MUST remain fully interactive during list renders with up to
1,000 tasks — no UI blocking. Memory usage MUST NOT grow unboundedly within
a single session; event listeners and subscriptions MUST be cleaned up when
components are destroyed.

**Technical decision guide**: Performance budgets MUST be defined at the
start of each feature and verified before merge. Any implementation that
breaches a budget MUST be optimized before PR approval — deferring
optimization is not acceptable. Lazy loading and pagination MUST be
considered for any data-driven feature before implementation begins.

### V. Simplicity & YAGNI

The simplest solution satisfying current requirements MUST be implemented.
Speculative abstractions, premature optimizations, and unspecified features
are forbidden. When multiple paths exist, the one with the fewest moving
parts MUST be chosen unless a measurable benefit justifies the added
complexity. Three similar lines of code are preferable to a premature
helper function. No half-finished implementations are permitted to merge.

**Technical decision guide**: Every new abstraction layer, file, or
dependency MUST be challenged with "is this needed now?" If the answer is
not a definitive yes, it MUST NOT be added. Over-engineering is treated
as a constitutional violation equivalent to shipping without tests.

## Technical Decision Guidelines

These guidelines translate the five Core Principles into concrete
implementation choices:

- **Library selection**: A new library is acceptable only if it (a) solves
  a real, current need not covered by existing dependencies, (b) is
  actively maintained with a healthy community, and (c) does not
  significantly increase bundle size without a measurable UX or DX benefit.
- **Architecture**: Prefer flat, feature-co-located structures over deeply
  nested technical-layer hierarchies. File organization MUST mirror feature
  and user-story boundaries.
- **State management**: State MUST be kept as local as possible. Global
  state is introduced only when data is genuinely shared across three or
  more independent components; this MUST be documented in the plan.
- **API contracts**: All external interfaces (endpoints, component props,
  event schemas) MUST be defined and reviewed before implementation begins.
  No implementation-first, contract-later workflows.
- **Accessibility**: WCAG 2.1 AA compliance is mandatory for all
  interactive UI elements and is part of the UX Consistency gate in every
  PR review.

## Development Workflow

- **Branching**: Each feature or bugfix MUST live on its own short-lived
  branch scoped to a single user story or task group.
- **Review gate**: All code changes MUST pass automated checks (lint,
  tests, type-check) before human review. Reviewers MUST explicitly verify
  Constitution compliance as part of the review checklist.
- **Commits**: Commits MUST be atomic (one logical change per commit).
  Commit messages MUST explain *why* the change is made, not just what
  changed.
- **Done definition**: A task is complete only when: code is merged, all
  automated checks pass, performance budgets are met, and the feature is
  manually verified against its spec acceptance scenarios.

## Governance

This Constitution supersedes all other project practices and conventions.
Any practice that conflicts with these principles MUST be updated to comply.

**Amendment procedure**:
1. Open a proposal describing the change and its rationale.
2. All active contributors review and reach consensus.
3. Bump the version following the versioning policy below.
4. Update all dependent templates and this document in the same commit.
5. Record the amendment date in the version line below.

**Versioning policy**:
- PATCH — wording clarifications, typo fixes, non-semantic refinements.
- MINOR — new principle or section added, or materially expanded guidance.
- MAJOR — principle removal or backward-incompatible redefinition.

**Compliance review**: Every PR MUST include a Constitution Check section
confirming no principles are violated. If a violation is unavoidable, it
MUST be documented in the plan's Complexity Tracking table with a
reasoned justification approved before implementation begins.

**Version**: 1.0.0 | **Ratified**: 2026-06-25 | **Last Amended**: 2026-06-25