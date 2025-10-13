---
description: "Task list template for feature implementation"
---

# Tasks: Generate SpecKits for Constitutional Principles

**Input**: Design documents from `/specs/001-you-are-an/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Tests are optional for this documentation-focused feature.

**Organization**: Tasks are grouped by user story to enable independent generation and verification of each SpecKit.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different sections, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Documentation: `specs/001-you-are-an/spec.md`
- Adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the SpecKits generation process

- [x] T001 Create initial SpecKits section structure in specs/001-you-are-an/spec.md

## Phase 2: Foundational (Prerequisites)

**Purpose**: Establish knowledge base for SpecKit generation

- [x] T002 Review constitution.md to understand all principles
- [x] T003 Review plan.md for technical context and constraints
- [x] T004 Review research.md for technology decisions

## Phase 3: User Story 1 - Generate Security SpecKit (P1)

**Purpose**: Create the Security SpecKit to guide secure implementation

**Independent Test**: Verify Security SpecKit includes Argon2, Zod, and compliance checks

- [x] T005 [US1] Write Purpose section for Security SpecKit in specs/001-you-are-an/spec.md
- [x] T006 [US1] Write Requirements section for Security SpecKit
- [x] T007 [US1] Write Implementation Guidelines section for Security SpecKit
- [x] T008 [US1] Write Compliance Verification section for Security SpecKit

**Checkpoint**: Security SpecKit complete and aligned with constitution I. Security & Privacy

## Phase 4: User Story 2 - Generate Performance SpecKit (P2)

**Purpose**: Create the Performance SpecKit to guide scalable implementation

**Independent Test**: Verify Performance SpecKit includes Prisma, PostgreSQL, Redis

- [x] T009 [US2] Write Purpose section for Performance SpecKit in specs/001-you-are-an/spec.md
- [x] T010 [US2] Write Requirements section for Performance SpecKit
- [x] T011 [US2] Write Implementation Guidelines section for Performance SpecKit
- [x] T012 [US2] Write Compliance Verification section for Performance SpecKit

**Checkpoint**: Performance SpecKit complete and aligned with constitution II. Performance & Scalability

## Phase 5: User Story 3 - Generate UX SpecKit (P3)

**Purpose**: Create the UX SpecKit to guide user interface implementation

**Independent Test**: Verify UX SpecKit includes Next.js, Tailwind, Shadcn/ui

- [x] T013 [US3] Write Purpose section for UX SpecKit in specs/001-you-are-an/spec.md
- [x] T014 [US3] Write Requirements section for UX SpecKit
- [x] T015 [US3] Write Implementation Guidelines section for UX SpecKit
- [x] T016 [US3] Write Compliance Verification section for UX SpecKit

**Checkpoint**: UX SpecKit complete and aligned with constitution III. User Experience & Onboarding

## Phase 6: User Story 4 - Generate API SpecKit (P3)

**Purpose**: Create the API SpecKit to guide API design and documentation

**Independent Test**: Verify API SpecKit includes REST/JSON, OpenAPI, role-based access

- [x] T017 [US4] Write Purpose section for API SpecKit in specs/001-you-are-an/spec.md
- [x] T018 [US4] Write Requirements section for API SpecKit
- [x] T019 [US4] Write Implementation Guidelines section for API SpecKit
- [x] T020 [US4] Write Compliance Verification section for API SpecKit

**Checkpoint**: API SpecKit complete and aligned with constitution VI. API Design & Extensibility

## Phase 7: User Story 5 - Generate Mobile SpecKit (P3)

**Purpose**: Create the Mobile SpecKit to guide cross-platform development

**Independent Test**: Verify Mobile SpecKit includes Kotlin Multiplatform

- [x] T021 [US5] Write Purpose section for Mobile SpecKit in specs/001-you-are-an/spec.md
- [x] T022 [US5] Write Requirements section for Mobile SpecKit
- [x] T023 [US5] Write Implementation Guidelines section for Mobile SpecKit
- [x] T024 [US5] Write Compliance Verification section for Mobile SpecKit

**Checkpoint**: Mobile SpecKit complete and aligned with constitution VII. Mobile & Cross-Platform

## Phase 8: User Story 6 - Generate Compliance SpecKit (P2)

**Purpose**: Create the Compliance SpecKit to guide regulatory compliance

**Independent Test**: Verify Compliance SpecKit includes double opt-in, logging

- [x] T025 [US6] Write Purpose section for Compliance SpecKit in specs/001-you-are-an/spec.md
- [x] T026 [US6] Write Requirements section for Compliance SpecKit
- [x] T027 [US6] Write Implementation Guidelines section for Compliance SpecKit
- [x] T028 [US6] Write Compliance Verification section for Compliance SpecKit

**Checkpoint**: Compliance SpecKit complete and aligned with constitution V. Compliance & Auditing

## Phase 9: User Story 7 - Generate Observability SpecKit (P2)

**Purpose**: Create the Observability SpecKit to guide monitoring implementation

**Independent Test**: Verify Observability SpecKit includes logging, metrics, tracing

- [x] T029 [US7] Write Purpose section for Observability SpecKit in specs/001-you-are-an/spec.md
- [x] T030 [US7] Write Requirements section for Observability SpecKit
- [x] T031 [US7] Write Implementation Guidelines section for Observability SpecKit
- [x] T032 [US7] Write Compliance Verification section for Observability SpecKit

**Checkpoint**: Observability SpecKit complete and aligned with constitution VIII. Observability & Maintenance

## Phase 10: User Story 8 - Generate Data Integrity SpecKit (P2)

**Purpose**: Create the Data Integrity SpecKit to guide type safety and versioning

**Independent Test**: Verify Data Integrity SpecKit includes TypeScript strict, semantic versioning

- [x] T033 [US8] Write Purpose section for Data Integrity SpecKit in specs/001-you-are-an/spec.md
- [x] T034 [US8] Write Requirements section for Data Integrity SpecKit
- [x] T035 [US8] Write Implementation Guidelines section for Data Integrity SpecKit
- [x] T036 [US8] Write Compliance Verification section for Data Integrity SpecKit

**Checkpoint**: Data Integrity SpecKit complete and aligned with constitution IV. Data Integrity & Governance

## Final Phase: Polish & Cross-Cutting Concerns

**Purpose**: Finalize and integrate all SpecKits

- [x] T037 Review all SpecKits for consistency and cross-references
- [x] T038 Update quickstart.md with SpecKit usage examples
- [x] T039 Validate all SpecKits against constitution principles
- [x] T040 Final proofreading and formatting of spec.md

## Dependencies

User story completion order (based on priorities):

- US1 (P1) → US2, US6, US7, US8 (P2) → US3, US4, US5 (P3)

No blocking dependencies between P2 or P3 stories - they can be developed in parallel after US1.

## Parallel Execution Examples

**Per User Story**:

- Within US1: Tasks T005-T008 can be done sequentially (same section)
- US2, US6, US7, US8 (P2): Can run in parallel after US1 completion
- US3, US4, US5 (P3): Can run in parallel after P2 completion

**Example Parallel Workflow**:

```
US1 Complete
├── US2 (Performance)
├── US6 (Compliance)
├── US7 (Observability)
└── US8 (Data Integrity)
    └── US3 (UX)
        ├── US4 (API)
        └── US5 (Mobile)
```

## Implementation Strategy

**MVP Scope**: Complete US1 (Security SpecKit) for immediate security guidance.

**Incremental Delivery**: Add one SpecKit per iteration, starting with P1, then P2 group, then P3 group.

**Risk Mitigation**: Each SpecKit is independently verifiable against constitution principles.

**Success Criteria**: All SpecKits generated, cross-referenced, and aligned with governance rules.
