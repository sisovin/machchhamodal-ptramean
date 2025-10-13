# Machchhamodal Ptramean Project

## Project overview

You’re building a Machchhamodal Ptramean platform that turns subscribers into loyal audiences: newsletters, lead magnets, public shops, campaigns, analytics, and real-time insights—delivered with a modern stack, strong security, and cross-platform reach. This document maps the “why” and “how” behind each feature and connects architecture choices to onboarding, performance, and business impact.

---

## Objectives and success criteria

- **Primary goal:** A complete newsletter and lead magnet platform with public shop pages, advanced audience management, email campaigns, and real-time analytics.
- **User outcomes:** Fast setup, intuitive freebie creation, clear insights, and reliable delivery across web and mobile.
- **Business outcomes:** Audience growth, conversion tracking, and SEO-driven discovery via username-based public pages.
- **Technical outcomes:** Strong type safety (TypeScript strict), secure auth (Argon2, JWT), scalable data (PostgreSQL + Prisma), fast UX (Next.js + Tailwind + Shadcn/ui), and reliable email (Resend).

---

## System architecture

### High-level architecture

- **Web app:** Next.js 15.5.2 (App Router) + React 19.2, TypeScript strict, Tailwind CSS, Shadcn/ui.
- **Backend:** Next.js server actions for secure mutations; Prisma ORM with PostgreSQL; Redis for sessions/cookies; Resend for email delivery; Zod for input validation.
- **Authentication:** Argon2 password hashing; JWT access tokens + refresh tokens; role-based authorization; Redis-backed session state.
- **Mobile:** Kotlin Multiplatform (shared business logic), native Android and iOS apps consuming the same API endpoints and real-time subscriptions.
- **Landing site:** Native PHP v8.4.5 CLI app for a comprehensive marketing homepage (fast rendering, independent deployment).
- **Storage:** Object storage (e.g., S3-compatible) for file uploads; CDN for asset delivery.
- **Real-time:** WebSockets or SSE channels for dashboards, builder previews, notifications.
- **Observability:** Centralized logging, metrics, tracing; feature-level analytics accessible in dashboard.

### Key integration boundaries

- **Email delivery:** Resend API for campaigns and transactional emails (double opt-in, confirmations, receipts).
- **Validation layer:** Zod schemas shared server/client to ensure consistent contracts.
- **API exposure:** REST/JSON endpoints with role-aware access; server actions for privileged mutations within the app.
- **CI/CD:** Automated tests, type checks, schema migrations (Prisma), and environment promotions.

---

## Data model and entities

### Core entities

- **User:** id, email, passwordHash (Argon2), roles, status, profile (username, display name), settings.
- **Organization/Workspace:** id, name, plan, members (roles: Owner, Admin, Editor, Analyst).
- **Audience:** id, name, tags, segments, owner; linked to subscribers.
- **Subscriber:** id, email, name, consent status, source, tags, custom fields, subscription channels, history.
- **Freebie (Lead Magnet):** id, title, type (ebook, template, checklist, bundle), files, preview config, versioning, publishing status.
- **Freebie shop:** username-based public page; vanity URL mapping to user/workspace; SEO metadata; listings of published freebies.
- **Campaign:** id, audience targeting, content, templates, send schedule, status, Resend message ids.
- **Delivery event:** opens, clicks, bounces, unsubscribes, complaints; linked to subscriber and campaign.
- **File asset:** id, storage URL, checksum, mime type, size, owner, access level, versions.
- **Import job:** source (CSV/Excel), mapping rules, validation report, deduplication strategy, status.
- **API token:** scoped tokens for external integrations with expiry and permissions.
- **Notification:** type, content, status, recipient, channel (in-app, email), real-time flag.
- **Dashboard metric snapshot:** aggregates for conversions, growth rates, send performance, attribution.

### Relationships and constraints

- **User ↔ Workspace:** many-to-many via membership with role-based permissions.
- **Workspace ↔ Audience:** one-to-many; Audiences own Subscribers.
- **Audience ↔ Subscriber:** many-to-many via segment membership and tags.
- **Freebie ↔ Workspace:** one-to-many; Freebies may be bundled; public state gated by compliance.
- **Campaign ↔ Audience/Segment:** targets one or more segments; captures Delivery events.
- **File asset ↔ Freebie/Campaign:** referenced for downloads and inline content.
- **Shop page ↔ Username:** unique constraint; resolves to workspace/public profile.
- **Import job ↔ Audience:** loads into specific audience with mapping.

---

## Feature specifications

### Complete newsletter management system

- **Composer:** Rich text + markdown + template blocks, reusable components (headers, CTAs).
- **Templates:** Versioned templates with preview and test sends; brand styles via Tailwind tokens.
- **Scheduling:** Immediate, scheduled, and timezone-aware delivery; throttling and batch controls.
- **A/B testing:** Subject lines, sender name, content block variants; auto-winner selection.
- **Compliance:** Double opt-in, one-click unsubscribe, footer compliance (address, privacy).

### Lead magnet/freebie builder with live preview

- **Drag-and-drop UI:** Blocks for cover, sections, media, checklist, forms, gated content.
- **Live preview:** Real-time rendering with WebSocket/SSE; responsive breakpoints preview.
- **File management:** Upload PDFs, images, templates; versioning and checksum validation.
- **Gating:** Email capture, custom fields, consent checkboxes; auto-tagging on download.
- **Delivery:** Instant email with secure download links; link expiration and anti-sharing guard.

### Public freebie shop pages (username-based)

- **Routing:** /@username shop pages with SEO-friendly slugs for freebies.
- **Customization:** Bio, featured items, categories, social links, cover image.
- **SEO:** OpenGraph, structured data (Product/CreativeWork), canonical links, sitemaps.
- **Analytics:** Page views, source attribution, conversion funnels, cohort analysis.

### Advanced contact & audience management

- **Profiles:** Unified subscriber timeline (opt-ins, campaigns, downloads, tags).
- **Segments:** Rule-based and ad-hoc segments (tags, behavior, properties).
- **Imports:** CSV/Excel with mapping, validation, deduplication, and rollback on errors.
- **Fields:** Custom fields with types and validation; GDPR-friendly consent tracking.

### Email campaign system with analytics

- **Resend integration:** Reliable send pipeline with status tracking and webhooks.
- **Tracking:** Opens, clicks, bounces, spam complaints; UTM append and attribution.
- **Conversion mapping:** Tie clicks to freebie downloads and subscriptions; multi-touch views.
- **Reports:** Delivery summary, engagement heatmaps, link performance, audience breakdowns.

### Real-time dashboard with insights

- **Live metrics:** New subscribers, conversions, send performance, top freebies, shop views.
- **Alerts:** Threshold-based notifications for bounce rate spikes or conversion drops.
- **Breakdowns:** per-audience, per-segment, per-campaign; exportable snapshots.

### User authentication & authorization

- **Auth stack:** Argon2 hashing, JWT access + refresh tokens, Redis-backed sessions.
- **RBAC:** Roles per workspace; policy checks on server actions and API routes.
- **Session security:** Cookie flags (HttpOnly, Secure), rotating refresh tokens, device tracking.
- **Audit:** Login history, token issuance, permission changes.

### Responsive design for all devices

- **Design system:** Tailwind + Shadcn/ui with responsive tokens; accessibility-first components.
- **Layouts:** Adaptive dashboards, builder grids, mobile-friendly forms and previews.
- **Performance:** Image optimization, code splitting, streaming SSR, priority hints.

### SEO-optimized public pages

- **Metadata:** Dynamic meta, OpenGraph/Twitter cards, LD+JSON structured data.
- **Indexing:** XML sitemaps, robots rules per item state, prefetch strategies.
- **Content quality:** Fast LCP, CLS control, semantic HTML, accessible navigation.

### Comprehensive, modern home landing web page (PHP)

- **Standalone:** Native PHP v8.4.5 CLI app renders landing site independently for resilience.
- **Features:** Hero, value props, interactive demos, pricing, docs links, testimonials.
- **Performance:** Cache-first rendering, CDN assets, server-side A/B content.

---

## User journeys and onboarding flows

### Creator onboarding

- **Account creation:** Email/password with Argon2 hashing and verification email.
- **Workspace setup:** Choose username, branding, default audience, sender domain.
- **First freebie:** Guided builder tour, sample template, publish to shop with preview.
- **First campaign:** Select audience, compose email, test send, schedule; view analytics.

### Subscriber journey

- **Discovery:** SEO-optimized shop page or shared link.
- **Capture:** Consent + email capture gate; instant delivery email via Resend.
- **Follow-up:** Welcome sequence, personalization via custom fields, preference center.

### Team collaboration

- **Roles:** Owner/Admin manage settings; Editor builds content; Analyst views analytics.
- **Workflows:** Draft → Review → Publish; approval gates for campaigns and freebies.
- **Notifications:** Real-time updates on approvals, deliveries, anomalies.

---

## API design and endpoints

### Principles

- **Consistency:** RESTful, resource-oriented, JSON responses; Zod-validated inputs.
- **Security:** JWT required; RBAC checks; rate limits; audit logging.
- **Versioning:** /v1 prefix; non-breaking evolutions; deprecations announced in dashboard.

### Representative endpoints

- **Auth:** POST /v1/auth/login, POST /v1/auth/refresh, POST /v1/auth/logout.
- **Users/Workspace:** GET/PUT /v1/users/me, GET/POST /v1/workspaces, POST /v1/workspaces/:id/members.
- **Audiences:** GET/POST /v1/audiences, GET/PUT /v1/audiences/:id, POST /v1/audiences/:id/segments.
- **Subscribers:** GET/POST /v1/subscribers, PUT /v1/subscribers/:id, POST /v1/subscribers/import.
- **Freebies:** GET/POST /v1/freebies, PUT /v1/freebies/:id, POST /v1/freebies/:id/publish.
- **Shop:** GET /v1/shops/:username, GET /v1/shops/:username/freebies.
- **Campaigns:** POST /v1/campaigns, POST /v1/campaigns/:id/schedule, GET /v1/campaigns/:id/stats.
- **Files:** POST /v1/files/upload, GET /v1/files/:id.
- **Notifications:** GET /v1/notifications, POST /v1/notifications/read.
- **Tokens:** POST /v1/api-tokens, DELETE /v1/api-tokens/:id.

### Server actions usage

- **Privileged mutations:** Creating campaigns, publishing freebies, imports—performed via server actions with session-bound context.
- **Validation:** Zod schemas guard input; failure states return structured errors.

---

## Security, privacy, and compliance

- **Password hashing:** Argon2 with strong parameters; salted hashes; rehash on policy updates.
- **Tokens:** Short-lived JWT access; refresh tokens rotated and stored securely; device binding.
- **RBAC enforcement:** Policies checked on every server action and API route; audit trails.
- **Transport security:** HTTPS everywhere; HSTS; secure cookies; CSRF protection on sensitive forms.
- **PII handling:** Minimal collection, explicit consent, export/delete on request; encrypted at rest where applicable.
- **Email compliance:** Unsubscribe headers, physical address, DMARC/SPF/DKIM alignment via sender domain setup.
- **Rate limiting:** IP + user + route-based limits with Redis tokens; abuse detection and lockouts.
- **File safety:** MIME validation, virus scanning hook, signed URLs with expirations.

---

## Performance, scalability, and reliability

- **Caching:** Redis for sessions and hot data; CDN for assets; HTTP caching for public pages.
- **Rendering:** Streaming SSR with Next.js; partial hydration for complex builders; React 19 concurrent features.
- **Database:** Prisma with optimized indexes (emails, usernames, event timestamps), connection pooling.
- **Queues:** Background jobs for imports, sends, and analytics aggregation; retry logic and dead-letter queues.
- **Real-time:** WebSocket/SSE with backpressure handling; presence channels for collaborative editing (future).
- **Resilience:** Graceful degradation—public shop remains online if dashboard is degraded; PHP landing page isolated.
- **Observability:** Structured logs, metrics (send rates, error rates), tracing for server actions, alerting.

---

## Mobile apps (Kotlin Multiplatform)

### Scope and parity

- **Feature parity:** Dashboard insights, subscriber management, campaign monitoring, notifications; lightweight freebie preview.
- **Shared logic:** Networking, models, validation in KMP; platform-specific UI with native patterns.

### Offline and sync

- **Local cache:** Recent metrics, subscriber lists; conflict resolution on reconnection.
- **Push notifications:** Campaign status, anomalies, approvals; deep links to specific resources.

### Authentication

- **Token management:** Secure storage (Keychain/EncryptedSharedPreferences); refresh flow; device registration.
- **RBAC:** Client-side gating of views; server-enforced policies on requests.

---

## Home landing website (native PHP)

### Purpose and positioning

- **Marketing hub:** Fast, independent landing with product education, demos, and SEO growth.
- **Resilience:** Operates even during web app maintenance; drives leads into the platform.

### Content and features

- **Sections:** Hero, value propositions, interactive demos (simulated builder previews), pricing, FAQs, testimonials, resources.
- **Performance:** Static caching, CDN, pre-rendered critical CSS/JS; accessibility scores monitored.
- **Lead capture:** Forms posting to API endpoints; double opt-in flow via Resend; attribution tags.

---

## Analytics, insights, and reporting

### Metrics and conversions

- **Key metrics:** Subscriber growth, conversion rates per freebie, campaign open/click/bounce, shop traffic sources.
- **Attribution:** UTM parameters, referrer tracking, last-touch and assisted conversions; per-username insights.
- **Cohorts:** Time-based cohorts for retention and re-engagement; segment comparisons.

### Dashboards and exports

- **Views:** Overview, Audience, Campaigns, Freebies, Shop; each with filters and drill-down.
- **Exports:** CSV/JSON exports for reports; API endpoints for BI tools; scheduled email summaries.
- **Alerts:** Real-time thresholds (e.g., bounce rate > X%) trigger notifications with suggested actions.

---

## File handling, imports, and API generation

### File upload and management

- **Process:** Client selects file → pre-signed URL → upload → verify checksum → attach to entity.
- **Governance:** Version history, rollback options, access controls, signed download URLs.

### CSV/Excel import functionality

- **Mapping:** Field mapping UI with type validation; preview sample rows; duplicate handling strategies.
- **Validation:** Zod schema validation; per-row error reporting; safe partial commits with resume.

### API endpoint generation

- **Tokens:** Scoped API tokens for external integrations; rate limits; metadata for docs.
- **Docs:** Auto-generated OpenAPI spec; example payloads; SDK snippets for KMP and JS (no code in this doc).

### Real-time notifications

- **Events:** New subscriber, campaign completed, deliverability warnings, shop conversion spikes.
- **Channels:** In-app feed, email notices, mobile push; granular preferences per user.

---

## Project delivery plan

### Phased roadmap

1. **Foundation:** Auth (Argon2/JWT/Redis), data models, workspace + audiences, file storage, basic dashboard.
2. **Builder & Shop:** Freebie builder with live preview, file handling, username-based public shop pages with SEO.
3. **Campaigns:** Newsletter composer, Resend integration, scheduling, tracking, analytics ingestion.
4. **Management:** Advanced audience segmentation, imports (CSV/Excel), preference center, unsubscribe flows.
5. **Insights:** Real-time dashboard, alerts, cohorts, exports, API tokens and docs.
6. **Mobile:** KMP apps with dashboard and notifications; offline cache; parity enhancements.
7. **Landing:** Native PHP marketing site, A/B content, lead capture integration.
8. **Hardening:** Performance tuning, rate limiting, audit, compliance, accessibility, localization.

### Success checkpoints

- **MVP complete:** Publish freebie, collect emails, send campaign, see conversions on dashboard.
- **Scale ready:** Smooth performance at 100k subscribers; reliable email deliverability; resilient public pages.
- **Team-ready:** Clear roles, approvals, notifications; exportable analytics; API access for integrations.

---

## Operational guidelines

### Environments and CI/CD

- **Envs:** Dev, Staging, Production with isolated databases and storage buckets.
- **Pipelines:** Type checks, tests, linting, Prisma migrations, artifact build, smoke tests, canary deploys.
- **Secrets:** Managed via environment vault; rotation policies; restricted access.

### Monitoring and support

- **SLIs:** Delivery success rate, dashboard latency, import throughput, error budgets.
- **Runbooks:** Incident response for deliverability, webhook failures, DB pressure, cache saturation.
- **Feedback loops:** In-app NPS for features; backlog prioritization driven by analytics and user input.

---