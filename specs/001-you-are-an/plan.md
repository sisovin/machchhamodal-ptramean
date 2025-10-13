# Implementation Plan: Generate SpecKits for Constitutional Principles

**Branch**: `001-you-are-an` | **Date**: 2025-10-13 | **Spec**: specs/001-you-are-an/spec.md
**Input**: Feature specification from `/specs/001-you-are-an/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Generate comprehensive SpecKits that operationalize constitutional principles into actionable development guidelines. Technical approach: Map principles to SpecKits, include required technologies and implementation patterns, ensure compliance verification.

## Technical Context

**Language/Version**: TypeScript strict mode, Next.js 15.5.2 (App Router), React 19.2, Kotlin Multiplatform, Native PHP v8.4.5 CLI  
**Primary Dependencies**: Prisma ORM, PostgreSQL, Tailwind CSS, Shadcn/ui Components, Resend API, Server Actions, Zod Validation, Redis, Argon2, JWT  
**Storage**: PostgreSQL, Redis, Object storage (e.g., S3-compatible)  
**Testing**: Jest for JS/TS, JUnit for Kotlin, PHPUnit for PHP  
**Target Platform**: Web (Next.js), Mobile (Android/iOS via Kotlin), Landing (PHP)  
**Project Type**: Web app with mobile extensions  
**Performance Goals**: Fast UX, scalable to 100k subscribers, reliable email delivery  
**Constraints**: Type safety, security, compliance  
**Scale/Scope**: Multi-audience subscriber management, campaigns, analytics, file management, imports, API generation, notifications

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- Security & Privacy: Must encrypt sensitive data with Argon2, validate inputs with Zod.
- Performance & Scalability: Must use Prisma + PostgreSQL, Redis for caching.
- User Experience: Must use Next.js, Tailwind, Shadcn/ui.
- Data Integrity: Must use TypeScript strict.
- Compliance: Must adhere to email regulations.
- API Design: Must design role-aware REST APIs.
- Mobile: Must support Kotlin Multiplatform.
- Observability: Must implement logging, metrics, tracing.

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

_Fill ONLY if Constitution Check has violations that must be justified_

| Violation                  | Why Needed         | Simpler Alternative Rejected Because |
| -------------------------- | ------------------ | ------------------------------------ |
| [e.g., 4th project]        | [current need]     | [why 3 projects insufficient]        |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient]  |
