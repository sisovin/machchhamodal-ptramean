# Data Model: Generate SpecKits for Constitutional Principles

## Entities

### SpecKit

- **id**: string (UUID, primary key)
- **name**: string (unique, e.g., "Security SpecKit")
- **purpose**: string (brief description aligning with constitution)
- **requirements**: array of strings (actionable requirements)
- **implementationGuidelines**: array of strings (technical patterns)
- **complianceVerification**: array of strings (how to validate)
- **relatedPrinciples**: array of Principle ids (foreign keys)

**Validation Rules**:

- id: required, unique
- name: required, 3-50 chars, unique
- purpose: required, 10-200 chars
- requirements: required, at least 1 item
- implementationGuidelines: required, at least 1 item
- complianceVerification: required, at least 1 item
- relatedPrinciples: required, at least 1 principle

### Principle

- **id**: string (UUID, primary key)
- **name**: string (unique, e.g., "I. Security & Privacy")
- **description**: string (detailed explanation)

**Validation Rules**:

- id: required, unique
- name: required, 5-100 chars, unique
- description: required, 20-500 chars

### Technology

- **id**: string (UUID, primary key)
- **name**: string (unique, e.g., "Argon2")
- **purpose**: string (why used in the stack)

**Validation Rules**:

- id: required, unique
- name: required, 2-50 chars, unique
- purpose: required, 10-200 chars

### ComplianceCheck

- **id**: string (UUID, primary key)
- **description**: string (what to check)
- **method**: string (how to verify, e.g., "code review", "test")
- **specKitId**: string (foreign key to SpecKit)

**Validation Rules**:

- id: required, unique
- description: required, 10-200 chars
- method: required, one of ["code review", "test", "audit", "manual"]
- specKitId: required, valid SpecKit id

## Relationships

- **SpecKit → Principle**: Many-to-many (via relatedPrinciples array)
- **SpecKit → Technology**: Many-to-many (implied through requirements/guidelines)
- **ComplianceCheck → SpecKit**: Many-to-one (via specKitId)

## State Transitions

- SpecKit: Draft → Published (once reviewed)
- Principle: Defined (static)
- Technology: Added (when new tech introduced)
- ComplianceCheck: Created → Passed/Failed (during verification)

## Constraints

- All SpecKits must reference at least one principle.
- Technologies must be from the approved stack.
- Compliance checks must be testable or verifiable.
