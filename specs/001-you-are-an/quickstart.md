# Quickstart: Generate SpecKits for Constitutional Principles

## Overview

This guide helps you use the generated SpecKits to implement features aligned with the project constitution.

## Prerequisites

- Access to the SpecKits in the spec file.
- Familiarity with the constitution principles.
- Development environment set up with the approved tech stack.

## Steps

### 1. Identify Relevant SpecKit

- Review the constitution principles for your feature.
- Select the corresponding SpecKit(s) (e.g., Security SpecKit for auth features).

### 2. Review Requirements

- Read the Purpose and Requirements sections.
- Ensure your implementation meets all listed requirements.

### 3. Follow Implementation Guidelines

- Use the provided patterns and technologies.
- Integrate TDD: Write tests first, then implement.

### 4. Verify Compliance

- Use the Compliance Verification methods.
- Conduct code reviews checking against SpecKit rules.
- Run CI/CD pipelines for automated checks.

### 5. Document and Iterate

- Update any necessary documentation.
- If issues arise, refer back to the constitution.

## Key Technologies

- **Frontend**: Next.js, React, TypeScript strict
- **Backend**: Server Actions, Prisma, PostgreSQL
- **Security**: Argon2, JWT, Zod
- **UI**: Tailwind, Shadcn/ui
- **Email**: Resend
- **Caching**: Redis
- **Mobile**: Kotlin Multiplatform
- **Landing**: PHP

## Troubleshooting

- If unclear, refer to the research.md for technology decisions.
- Check data-model.md for entity structures.
- Ensure all constitution gates are passed.

## Usage Examples

### Example: Apply Security SpecKit

1. Open `specs/001-you-are-an/spec.md` and locate the "Security SpecKit" section.
2. Confirm required technologies: Argon2, Zod, JWT.
3. Implement server action for login using server actions and Argon2 for hashing.
4. Share Zod schemas between `frontend` and `backend` code paths to ensure identical validation.
5. Verify compliance: run type checks and basic unit tests that assert Zod rejects invalid inputs and password hashes use Argon2 parameters outlined in the SpecKit.

### Example: Verify Performance SpecKit

1. Review the "Performance SpecKit" in `specs/001-you-are-an/spec.md` for caching and Prisma guidelines.
2. Add Redis caching for session reads and a query inspector to measure slow queries.
3. Run a simple benchmark against a representative Prisma query and record cache hit ratio.

### How to verify a SpecKit is implementation-ready

- Each SpecKit must include: Purpose, Requirements, Implementation Guidelines, Compliance Verification.
- Run the checklist in `specs/001-you-are-an/checklists/requirements.md` and ensure all items are checked.
- Create a small proof-of-concept implementation for any critical requirements (e.g., Argon2 login flow) and include automated checks in CI.
