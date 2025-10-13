# Machchhamodal Ptramean Constitution

<!--
Version change: initial → 1.0.0
List of modified principles: All principles added as new.
Added sections: Security Requirements, Development Workflow, Governance
Removed sections: None
Templates requiring updates: plan-template.md (Constitution Check section updated)
Follow-up TODOs: Set RATIFICATION_DATE upon ratification
-->

## Core Principles

### I. Security & Privacy

- **Encrypt_Sensitive_Data_At_Rest**: All sensitive data, including passwords and user information, must be encrypted using Argon2 for hashing and secure protocols for transmission.
- **Validate_Inputs_Strictly**: Implement Zod schemas for all input validation on both client and server sides to ensure data integrity and prevent malicious inputs.

### II. Performance & Scalability

- **Optimize_Data_Access_Patterns**: Utilize Prisma ORM with PostgreSQL for efficient and scalable database operations.
- **Implement_Caching_For_Speed**: Use Redis for session management and caching to maintain fast user experience.

### III. User Experience & Onboarding

- **Deliver_Modern_Intuitive_UI**: Build interfaces using Next.js, Tailwind CSS, and Shadcn/ui for a responsive and modern user experience.
- **Enable_Live_Previews**: Integrate WebSockets or SSE for real-time previews in builders and dashboards.

### IV. Data Integrity & Governance

- **Enforce_Strict_Type_Safety**: Require TypeScript strict mode across all codebases to maintain data integrity.
- **Version_Resources_Properly**: Implement semantic versioning for freebies, campaigns, and APIs to manage changes.

### V. Compliance & Auditing

- **Adhere_To_Email_Regulations**: Ensure double opt-in, one-click unsubscribe, and footer compliance for all email communications.
- **Log_Actions_For_Auditing**: Maintain centralized logging for all user actions and system events.

### VI. API Design & Extensibility

- **Design_Role_Aware_APIs**: Expose REST/JSON endpoints with role-based access controls.
- **Provide_Auto_Generated_Docs**: Generate OpenAPI specs and SDK snippets for API consumers.

### VII. Mobile & Cross-Platform

- **Support_Multi_Platform_Apps**: Use Kotlin Multiplatform for shared logic across Android and iOS.
- **Ensure_API_Consistency**: Maintain parity in API consumption for mobile and web clients.

### VIII. Observability & Maintenance

- **Implement_Comprehensive_Observability**: Use logging, metrics, and tracing for system monitoring.
- **Monitor_Key_Performance_Indicators**: Track SLIs such as delivery rates and latencies.

## Security Requirements

Technology stack must include TypeScript strict, Argon2 for password hashing, JWT for authentication, PostgreSQL for data, Redis for sessions, Resend for email. Compliance with email regulations (double opt-in, unsubscribe) is mandatory. All data transmissions must be secure.

## Development Workflow

Follow Test-Driven Development (TDD) with red-green-refactor cycle. Implement code reviews for all PRs. Use CI/CD pipelines with type checks, tests, linting, and Prisma migrations. Enforce complexity justification and compliance verification in reviews.

## Governance

Constitution supersedes all other practices. Amendments require documentation, approval, and migration plan. Versioning follows semantic versioning. All PRs/reviews must verify compliance with principles. Use centralized logging and metrics for runtime guidance.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): Original adoption date unknown | **Last Amended**: 2025-10-13
