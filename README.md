# Machchhamodal Ptramean

A comprehensive newsletter and lead magnet platform that turns subscribers into loyal audiences. Built with modern technologies for fast setup, intuitive content creation, clear analytics, and reliable email delivery.

## 🚀 Features

### Core Platform

- **Multi-audience subscriber management** - Organize and segment your audience effectively
- **Drag-and-drop freebie builder** - Create lead magnets with live preview
- **Public shop pages** - Custom username-based pages with SEO optimization
- **Email campaign creation** - Rich text composer with scheduling and A/B testing
- **Analytics dashboard** - Real-time insights with conversion tracking
- **File upload and management** - Secure handling of assets with versioning
- **CSV/Excel import functionality** - Bulk import subscribers with validation
- **API endpoint generation** - RESTful APIs with auto-generated documentation
- **Real-time notifications** - In-app and email alerts for key events

### Technical Highlights

- **TypeScript strict mode** - Type-safe development across the entire codebase
- **Next.js 15.5.2 (App Router)** - Modern React framework for optimal performance
- **Prisma ORM** - Type-safe database access with PostgreSQL
- **Authentication** - Argon2 password hashing, JWT tokens, role-based access
- **Real-time features** - WebSockets and SSE for live previews and notifications
- **Cross-platform mobile** - Kotlin Multiplatform for Android and iOS apps
- **Landing page** - Native PHP for fast, independent marketing site
- **Compliance** - Double opt-in, unsubscribe flows, email regulations
- **Observability** - Centralized logging, metrics, and tracing

## 🏗️ Architecture

### System Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js Web   │    │   Mobile Apps   │    │   PHP Landing   │
│   App Router    │    │ Kotlin Multi-   │    │   Page (Fast   │
│                 │    │ platform        │    │   Rendering)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   Server API    │
                    │  Server Actions │
                    │   Zod Validation│
                    └─────────────────┘
                             │
                    ┌─────────────────┐
                    │   Database      │
                    │   PostgreSQL    │
                    │   Prisma ORM    │
                    └─────────────────┘
                             │
                    ┌─────────────────┐
                    │   Services      │
                    │   Redis Cache   │
                    │   Resend Email  │
                    │   File Storage  │
                    └─────────────────┘
```

### Tech Stack

#### Frontend & UI

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript (strict mode)
- **UI Library**: React 19.2
- **Styling**: Tailwind CSS
- **Components**: Shadcn/ui
- **Forms**: Server Actions with Zod validation

#### Backend & API

- **Runtime**: Node.js (via Next.js)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: Argon2 + JWT + Redis sessions
- **Email**: Resend API
- **Caching**: Redis
- **File Storage**: S3-compatible object storage

#### Mobile

- **Framework**: Kotlin Multiplatform
- **Platforms**: Android (native), iOS (native)
- **API Client**: Shared Kotlin code consuming REST APIs

#### Marketing Site

- **Language**: PHP v8.4.5 (native CLI)
- **Purpose**: Fast, independent landing page
- **Features**: Lead capture, A/B content, SEO optimization

#### Development & Quality

- **Testing**: Jest (JS/TS), JUnit (Kotlin), PHPUnit (PHP)
- **Linting**: ESLint, Prettier
- **CI/CD**: Automated pipelines with type checks and migrations
- **Observability**: Centralized logging, metrics, tracing

## 📋 Prerequisites

- **Node.js** 18+ (for Next.js development)
- **PostgreSQL** 13+ (database)
- **Redis** 6+ (caching and sessions)
- **PHP** 8.4.5+ (for landing page)
- **Kotlin** 1.9+ (for mobile development)
- **Git** (version control)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/sisovin/machchhamodal-ptramean.git
cd machchhamodal-ptramean
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

```bash
cp .env.example .env.local
# Edit .env.local with your database URL, Redis connection, etc.
```

### 4. Database Setup

```bash
npx prisma generate
npx prisma db push
```

### 5. Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

### 6. Mobile Development

```bash
# Android
cd android
./gradlew build

# iOS (macOS only)
cd ios
pod install
open MachchhamodalPtramean.xcworkspace
```

### 7. Landing Page

```bash
cd landing
php index.php
```

## 📁 Project Structure

```
machchhamodal-ptramean/
├── .github/                 # GitHub configuration and workflows
│   ├── prompts/            # SpecKit prompts
│   └── copilot-instructions.md
├── .specify/               # Project governance and templates
│   ├── memory/            # Constitution and state
│   ├── scripts/           # Automation scripts
│   └── templates/         # Document templates
├── specs/                  # Feature specifications
├── backend/                # (Future) Dedicated backend if needed
├── frontend/               # Next.js web application
│   ├── app/               # App Router pages
│   ├── components/        # Reusable UI components
│   ├── lib/               # Utilities and configurations
│   └── styles/            # Global styles
├── mobile/                 # Kotlin Multiplatform mobile apps
│   ├── android/           # Android app
│   ├── ios/               # iOS app
│   └── shared/            # Shared business logic
├── landing/                # PHP landing page
├── tests/                  # Integration and E2E tests
├── Project-Document.md     # Comprehensive project documentation
├── README.md              # This file
└── package.json           # Dependencies and scripts
```

## 🔧 Development Guidelines

### Constitutional Principles

This project follows strict governance principles defined in `.specify/memory/constitution.md`:

1. **Security & Privacy** - Argon2 hashing, JWT auth, input validation
2. **Performance & Scalability** - Prisma ORM, Redis caching, optimized queries
3. **User Experience** - Next.js, Tailwind, Shadcn/ui, live previews
4. **Data Integrity** - TypeScript strict, semantic versioning
5. **Compliance & Auditing** - Double opt-in, centralized logging
6. **API Design** - RESTful endpoints, OpenAPI docs, role-based access
7. **Mobile & Cross-Platform** - Kotlin Multiplatform, shared APIs
8. **Observability & Maintenance** - Logging, metrics, tracing

### Code Quality

- **TypeScript Strict**: All code must pass strict type checking
- **TDD Approach**: Tests written before implementation
- **Code Reviews**: All PRs reviewed for constitutional compliance
- **Linting**: ESLint and Prettier enforced
- **Security**: Regular dependency updates and security audits

### Commit Convention

```
type(scope): description

Types: feat, fix, docs, style, refactor, test, chore
Scopes: web, mobile, api, landing, infra, etc.
```

### Branch Strategy

- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: Feature branches
- `hotfix/*`: Critical fixes

## 🧪 Testing

### Unit Tests

```bash
npm run test:unit
```

### Integration Tests

```bash
npm run test:integration
```

### E2E Tests

```bash
npm run test:e2e
```

### Mobile Tests

```bash
# Android
./gradlew test

# iOS
xcodebuild test -scheme MachchhamodalPtramean
```

## 🚢 Deployment

### Web Application

```bash
npm run build
npm run start
```

### Database Migrations

```bash
npx prisma migrate deploy
```

### Mobile Apps

```bash
# Android
./gradlew assembleRelease

# iOS
xcodebuild -scheme MachchhamodalPtramean archive
```

### Landing Page

Deploy PHP files to web server with appropriate configuration.

## 📊 Monitoring & Observability

- **Logging**: Centralized with structured logs
- **Metrics**: Performance and usage tracking
- **Tracing**: Distributed request tracing
- **Alerts**: Automated notifications for critical issues
- **Dashboards**: Real-time monitoring interfaces

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow constitutional principles and development guidelines
4. Write tests for new functionality
5. Ensure all checks pass
6. Commit with conventional format
7. Push and create a Pull Request

### SpecKit Development

All features must follow the generated SpecKits:

- **Security SpecKit**: For authentication and data protection
- **Performance SpecKit**: For database and caching optimization
- **UX SpecKit**: For user interface and experience
- **API SpecKit**: For endpoint design and documentation
- **Mobile SpecKit**: For cross-platform development
- **Compliance SpecKit**: For regulatory requirements
- **Observability SpecKit**: For monitoring and maintenance
- **Data Integrity SpecKit**: For type safety and versioning

## 📝 License

This project is proprietary. See LICENSE file for details.

## 📞 Support

- **Documentation**: See `Project-Document.md` for detailed specifications
- **Issues**: Use GitHub Issues for bugs and feature requests
- **Discussions**: GitHub Discussions for questions and community support

## 🗺️ Roadmap

### Phase 1: Foundation (Current)

- ✅ Constitutional governance established
- ✅ Tech stack selected and configured
- 🔄 Authentication and user management
- 🔄 Basic dashboard and navigation

### Phase 2: Builder & Shop

- 🔄 Freebie drag-and-drop builder
- 🔄 Public shop pages with SEO
- 🔄 File upload and management

### Phase 3: Campaigns

- 🔄 Email composer with templates
- 🔄 Campaign scheduling and tracking
- 🔄 A/B testing capabilities

### Phase 4: Advanced Features

- 🔄 Audience segmentation and imports
- 🔄 Advanced analytics and reporting
- 🔄 API endpoints and integrations

### Phase 5: Mobile & Scale

- 🔄 Kotlin Multiplatform apps
- 🔄 Performance optimization
- 🔄 Enterprise features

### Phase 6: Polish & Launch

- 🔄 Comprehensive testing
- 🔄 Documentation completion
- 🔄 Production deployment

## 🙏 Acknowledgments

- Built with modern web technologies and best practices
- Inspired by successful newsletter platforms
- Community contributions and feedback welcome

---

**Machchhamodal Ptramean** - Transform subscribers into loyal audiences with powerful, easy-to-use tools.
