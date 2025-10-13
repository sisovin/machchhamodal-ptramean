# Feature Specification: Generate SpecKits for Constitutional Principles

**Feature Branch**: `001-you-are-an`  
**Created**: 2025-10-13  
**Status**: Draft  
**Input**: User description: "You are an expert in software specification design and project governance. Using the attached constitution.md document, generate comprehensive **GitHub SpecKits specifications** that operationalize the constitutional principles into actionable development guidelines.

Follow this structured approach:

1. **Map Constitutional Principles to SpecKit Components**:

   - Analyze each principle from the constitution (Security, Performance, UX, Data Integrity, Compliance, API, Mobile, Observability)
   - Translate abstract principles into concrete implementation requirements

2. **Generate SpecKit Structure**:
   Create specifications for:

   - **Security SpecKit**: Authentication, input validation, encryption requirements
   - **Performance SpecKit**: Caching strategies, database optimization, rendering patterns
   - **UX SpecKit**: UI components, onboarding flows, preview systems
   - **API SpecKit**: Endpoint design, documentation standards, versioning
   - **Mobile SpecKit**: Cross-platform requirements, offline capabilities
   - **Compliance SpecKit**: Email regulations, audit logging, data governance

3. **Include Implementation Details**:
   For each SpecKit, specify:

   - **Required Technologies** (e.g., Argon2, Zod, Redis, Prisma)
   - **Implementation Patterns** (e.g., server actions, WebSocket previews)
   - **Validation Criteria** (how to verify compliance)
   - **Testing Requirements** (what to test and how)

4. **Align with Development Workflow**:

   - Integrate TDD requirements into each SpecKit
   - Specify code review checkpoints for constitutional compliance
   - Define CI/CD pipeline integration points

5. **Format for Immediate Use**:
   Present as markdown with clear sections:

   ```markdown
   ## [SpecKit Name]

   ### Purpose

   [Brief description aligning with constitution principles]

   ### Requirements

   - [Specific, actionable requirements]

   ### Implementation Guidelines

   - [Technical patterns and examples]

   ### Compliance Verification

   - [How to validate adherence]
   ```

6. **Ensure Cross-Reference**:
   - Link each SpecKit requirement back to specific constitutional principles
   - Maintain consistency with the governance and versioning rules

Generate a complete set of SpecKits that transform constitutional principles into executable development specifications.

- **Constitutional Alignment**: Explicitly ties SpecKits back to your established principles
- **Structured Output**: Requests organized, markdown-formatted specifications
- **Actionable Details**: Asks for implementation patterns, not just abstract concepts
- **Workflow Integration**: Ensures SpecKits fit into your existing TDD and CI/CD processes
- **Verification Focus**: Includes compliance validation methods for each SpecKit
- **Technology Specificity**: Leverages your defined stack (Argon2, Zod, Redis, etc.)"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Generate Security SpecKit (Priority: P1)

As a developer, I want a Security SpecKit that details authentication, input validation, and encryption requirements so that I can implement secure features aligned with constitutional principles I. Security & Privacy.

**Why this priority**: Security is the highest priority for protecting user data and system integrity.

**Independent Test**: Can be tested by verifying the SpecKit includes Argon2 for hashing, Zod for validation, and compliance checks.

**Acceptance Scenarios**:

1. Given the constitution has security principles, When the Security SpecKit is generated, Then it specifies using Argon2 for password hashing and JWT for tokens.
2. Given input validation needs, When implementing, Then use Zod schemas on client and server.

---

### User Story 2 - Generate Performance SpecKit (Priority: P2)

As a developer, I want a Performance SpecKit that outlines caching strategies, database optimization, and rendering patterns so that I can build fast, scalable features per principle II. Performance & Scalability.

**Why this priority**: Performance ensures user satisfaction and scalability.

**Independent Test**: Can be tested by checking the SpecKit includes Redis for caching and Prisma for queries.

**Acceptance Scenarios**:

1. Given database access, When optimizing, Then use Prisma ORM with PostgreSQL.
2. Given session management, When caching, Then use Redis.

---

### User Story 3 - Generate UX SpecKit (Priority: P3)

As a developer, I want a UX SpecKit that specifies UI components, onboarding flows, and preview systems so that I can deliver modern, intuitive interfaces per principle III. User Experience & Onboarding.

**Why this priority**: UX drives user adoption and satisfaction.

**Independent Test**: Can be tested by verifying the SpecKit includes Next.js, Tailwind, Shadcn/ui.

**Acceptance Scenarios**:

1. Given UI needs, When building, Then use Next.js with Tailwind and Shadcn/ui.
2. Given previews, When implementing, Then use WebSockets or SSE.

---

### User Story 4 - Generate API SpecKit (Priority: P3)

As a developer, I want an API SpecKit that defines endpoint design, documentation standards, and versioning so that I can create extensible APIs per principle VI. API Design & Extensibility.

**Why this priority**: APIs enable integrations and extensibility.

**Independent Test**: Can be tested by checking the SpecKit includes REST/JSON endpoints and OpenAPI docs.

**Acceptance Scenarios**:

1. Given API needs, When designing, Then use REST/JSON with role-based access.
2. Given documentation, When generating, Then use OpenAPI specs and SDK snippets.

---

### User Story 5 - Generate Mobile SpecKit (Priority: P3)

As a developer, I want a Mobile SpecKit that outlines cross-platform requirements and offline capabilities so that I can support Android and iOS per principle VII. Mobile & Cross-Platform.

**Why this priority**: Mobile expands reach.

**Independent Test**: Can be tested by verifying the SpecKit includes Kotlin Multiplatform.

**Acceptance Scenarios**:

1. Given cross-platform needs, When implementing, Then use Kotlin Multiplatform for shared logic.
2. Given API access, When consuming, Then ensure parity with web.

---

### User Story 6 - Generate Compliance SpecKit (Priority: P2)

As a developer, I want a Compliance SpecKit that covers email regulations, audit logging, and data governance so that I can ensure legal and regulatory compliance per principle V. Compliance & Auditing.

**Why this priority**: Compliance is critical for legal adherence.

**Independent Test**: Can be tested by checking the SpecKit includes double opt-in and logging.

**Acceptance Scenarios**:

1. Given email sending, When implementing, Then use double opt-in and unsubscribe flows.
2. Given actions, When logging, Then maintain centralized logs.

---

### User Story 7 - Generate Observability SpecKit (Priority: P2)

As a developer, I want an Observability SpecKit that specifies logging, metrics, and tracing so that I can monitor and maintain the system per principle VIII. Observability & Maintenance.

**Why this priority**: Observability ensures reliability.

**Independent Test**: Can be tested by verifying the SpecKit includes SLIs and tracing.

**Acceptance Scenarios**:

1. Given system monitoring, When implementing, Then use centralized logging and metrics.
2. Given performance, When tracking, Then monitor SLIs like delivery rates.

---

### User Story 8 - Generate Data Integrity SpecKit (Priority: P2)

As a developer, I want a Data Integrity SpecKit that enforces type safety and versioning so that I can maintain data consistency per principle IV. Data Integrity & Governance.

**Why this priority**: Data integrity prevents errors.

**Independent Test**: Can be tested by checking the SpecKit includes TypeScript strict and semantic versioning.

**Acceptance Scenarios**:

1. Given code, When writing, Then use TypeScript strict mode.
2. Given resources, When versioning, Then use semantic versioning.

## Functional Requirements

- Each SpecKit must be generated in the specified markdown format with Purpose, Requirements, Implementation Guidelines, and Compliance Verification sections.
- SpecKits must explicitly reference constitutional principles (e.g., linked to I. Security & Privacy).
- Include required technologies: Argon2, Zod, Redis, Prisma, Next.js, Tailwind, Shadcn/ui, WebSockets, SSE, REST/JSON, OpenAPI, Kotlin Multiplatform, Resend, PostgreSQL, JWT.
- Integrate TDD: Write tests before implementation, follow red-green-refactor.
- Code review checkpoints: Reviewers must verify compliance with SpecKits.
- CI/CD integration: Run type checks, tests, linting, Prisma migrations in pipelines.

## Success Criteria

- All 8 SpecKits generated and fully aligned with constitution principles.
- 100% of requirements are actionable, measurable, and technology-agnostic where appropriate.
- Developers report 90% reduction in ambiguity when implementing features.
- Compliance verification methods are testable and integrated into workflows.
- SpecKits enable independent implementation and testing of features.

## Key Entities

- SpecKit: Structured document operationalizing constitutional principles.
- Principle: Named rule from the constitution (e.g., I. Security & Privacy).
- Technology: Specified tool or library (e.g., Argon2, Zod).
- Compliance Check: Method to verify adherence (e.g., code review, tests).

## Assumptions

- Constitution.md is finalized and accessible.
- Development team has access to all specified technologies.
- TDD and code reviews are standard practices.
- CI/CD pipelines support the required checks.

## Generated SpecKits

### Security SpecKit

#### Purpose

Operationalize constitutional principles I. Security & Privacy by ensuring all authentication, input validation, and encryption are implemented securely.

#### Requirements

- Use Argon2 for password hashing with appropriate parameters.
- Implement JWT for access and refresh tokens with secure storage.
- Validate all inputs using Zod schemas on both client and server.
- Encrypt sensitive data at rest using industry-standard algorithms.

#### Implementation Guidelines

- For authentication: Use server actions for login, store tokens in httpOnly cookies.
- For validation: Share Zod schemas between client and server to ensure consistency.
- For encryption: Use libraries compatible with Argon2 and secure key management.

#### Compliance Verification

- Code reviews must check for Argon2 usage in password handling.
- Tests must verify Zod validation rejects invalid inputs.
- Security audits must confirm encryption standards.

### Performance SpecKit

#### Purpose

Align with principle II. Performance & Scalability by optimizing data access and caching for fast, scalable operations.

#### Requirements

- Use Prisma ORM with PostgreSQL for all database operations.
- Implement Redis for session management and caching.
- Optimize queries to avoid N+1 problems and use indexes appropriately.

#### Implementation Guidelines

- For data access: Use Prisma's query optimization features and batching.
- For caching: Cache user sessions and frequently accessed data in Redis.
- For rendering: Use Next.js server components for efficient rendering.

#### Compliance Verification

- Performance tests must measure query times and cache hit rates.
- Code reviews must verify Prisma usage and Redis integration.
- Monitoring must track database performance metrics.

### UX SpecKit

#### Purpose

Support principle III. User Experience & Onboarding by delivering modern, intuitive interfaces with live previews.

#### Requirements

- Build UIs using Next.js 15, Tailwind CSS, and Shadcn/ui components.
- Implement live previews using WebSockets or SSE for real-time updates.
- Ensure responsive design across devices.

#### Implementation Guidelines

- For components: Use Shadcn/ui for consistent, accessible components.
- For previews: Establish WebSocket connections for builder updates.
- For onboarding: Provide step-by-step flows with clear CTAs.

#### Compliance Verification

- UI tests must verify responsiveness and accessibility.
- User testing must confirm intuitive navigation.
- Code reviews must check for Tailwind and Shadcn/ui usage.

### API SpecKit

#### Purpose

Enable principle VI. API Design & Extensibility by creating role-aware, documented APIs.

#### Requirements

- Expose REST/JSON endpoints with role-based access controls.
- Generate OpenAPI specs and SDK snippets for external integrations.
- Implement semantic versioning for API changes.

#### Implementation Guidelines

- For endpoints: Use server actions or API routes with middleware for auth.
- For docs: Auto-generate OpenAPI from code annotations.
- For versioning: Use URL versioning (e.g., /v1/resource).

#### Compliance Verification

- API tests must verify role-based access.
- Documentation reviews must confirm OpenAPI accuracy.
- Integration tests must check SDK compatibility.

### Mobile SpecKit

#### Purpose

Fulfill principle VII. Mobile & Cross-Platform by supporting Android and iOS with shared logic.

#### Requirements

- Use Kotlin Multiplatform for business logic shared between platforms.
- Ensure API consumption parity with web clients.
- Support offline capabilities where feasible.

#### Implementation Guidelines

- For shared logic: Implement core features in Kotlin Multiplatform.
- For platforms: Use native Android and iOS wrappers.
- For offline: Cache data locally and sync when online.

#### Compliance Verification

- Cross-platform tests must verify identical behavior.
- Code reviews must check KMP integration.
- User tests must confirm offline functionality.

### Compliance SpecKit

#### Purpose

Adhere to principle V. Compliance & Auditing by implementing email regulations and audit logging.

#### Requirements

- Use Resend for email with double opt-in and one-click unsubscribe.
- Maintain centralized logging for all user actions.
- Ensure footer compliance in emails.

#### Implementation Guidelines

- For email: Integrate Resend with opt-in flows and unsubscribe links.
- For logging: Use structured logging with user IDs and timestamps.
- For compliance: Include required footer text in all emails.

#### Compliance Verification

- Email tests must verify opt-in and unsubscribe flows.
- Audit logs must be reviewable for compliance.
- Code reviews must check Resend integration.

### Observability SpecKit

#### Purpose

Support principle VIII. Observability & Maintenance with comprehensive monitoring.

#### Requirements

- Implement centralized logging, metrics, and tracing.
- Track SLIs such as delivery success rate and dashboard latency.
- Use feature-level analytics.

#### Implementation Guidelines

- For logging: Use structured logs with levels and contexts.
- For metrics: Collect performance and usage metrics.
- For tracing: Implement distributed tracing for requests.

#### Compliance Verification

- Monitoring dashboards must display SLIs.
- Incident reviews must use logs and traces.
- Code reviews must verify observability integration.

### Data Integrity SpecKit

#### Purpose

Enforce principle IV. Data Integrity & Governance through type safety and versioning.

#### Requirements

- Use TypeScript strict mode for all code.
- Implement semantic versioning for freebies, campaigns, and APIs.
- Validate data schemas consistently.

#### Implementation Guidelines

- For types: Enable strict mode and use interfaces for data models.
- For versioning: Use MAJOR.MINOR.PATCH for changes.
- For validation: Use Zod for runtime checks.

#### Compliance Verification

- Type checks must pass in CI/CD.
- Version changes must follow semantic rules.
- Code reviews must enforce TypeScript strict usage.
