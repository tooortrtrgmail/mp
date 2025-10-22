# Mpumalanga CET College Website

## Overview

This is a full-stack web application for the Mpumalanga Community Education and Training (CET) College. The application serves as the primary digital presence for the institution, enabling students, staff, and vendors to interact with the college through various features including program exploration, student enrollment, job applications, tender submissions, and vendor registration.

The system is built as a modern single-page application (SPA) with a REST API backend, designed to provide an accessible, professional, and user-friendly experience for the educational institution's diverse stakeholders.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query (React Query)** for server state management and data fetching
- **Tailwind CSS** with custom design system for styling
- **Shadcn/ui** component library (New York variant) for consistent UI components

**Design Approach:**
- Material Design principles adapted for institutional credibility
- WCAG AA accessibility compliance with high contrast and readable typography
- Custom color palette based on college branding (primary blue and accent orange)
- Responsive, mobile-first design
- Component-based architecture with reusable UI elements

**Key Frontend Features:**
- Public-facing pages: Home, About, Centres, Programmes, Careers, Procurement, Contact, Enrollment
- Admin dashboard with content management capabilities
- Form handling with client-side validation
- Toast notifications for user feedback
- Search and filtering capabilities across data collections

### Backend Architecture

**Technology Stack:**
- **Express.js** as the web framework
- **TypeScript** for type safety across the stack
- **Drizzle ORM** for database interactions with PostgreSQL
- **Passport.js** with Local Strategy for authentication
- **Express Session** with cookie-based session management
- **Crypto (scrypt)** for secure password hashing

**API Design:**
- RESTful API endpoints following resource-based URL patterns
- Session-based authentication with HTTP-only cookies
- Role-based access control (admin vs. public users)
- Centralized error handling and request logging
- CRUD operations for core entities: centres, programmes, vacancies, tenders

**Key Backend Features:**
- User authentication and session management
- Admin authorization middleware
- File upload handling for applications and documents
- Database seeding for initial data population
- Middleware for JSON body parsing and request logging

### Database Architecture

**Technology:** PostgreSQL (via Neon serverless)

**Schema Design:**
- **users** - Authentication and user management (username, hashed password, role, email)
- **centres** - Learning centre locations and contact information
- **programmes** - Educational programmes with categories and requirements
- **vacancies** - Job postings with departments and closing dates
- **tenders** - Procurement opportunities with document attachments
- **jobApplications** - Applications for job vacancies
- **vendorRegistrations** - Supplier registration submissions
- **studentRegistrations** - Student enrollment applications
- **newsletters** - Email subscription management

**Design Decisions:**
- UUID primary keys for all tables (using PostgreSQL `gen_random_uuid()`)
- Array fields for multi-valued attributes (e.g., programs offered at centres)
- Timestamp fields for deadline tracking (vacancies, tenders)
- Text fields for flexible content storage (descriptions, requirements)
- Normalized design with foreign key relationships

### Authentication & Authorization

**Strategy:** Session-based authentication using Passport.js

**Implementation:**
- Local strategy with username/password credentials
- Password hashing using Node.js crypto (scrypt) with random salt
- Timing-safe password comparison to prevent timing attacks
- Session storage with configurable cookie settings (secure flag in production)
- Role-based middleware to protect admin routes

**Design Rationale:**
- Session-based chosen over JWT for better security in server-rendered contexts
- Scrypt provides modern, secure password hashing with built-in salt
- Simple role system (admin vs. public) appropriate for institutional use case

### File Organization

**Monorepo Structure:**
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and schemas (used by both frontend and backend)
- `/migrations` - Drizzle ORM database migrations
- `/attached_assets` - Static assets and generated images

**Path Aliases:**
- `@/` → `client/src/` (frontend components, pages, utilities)
- `@shared/` → `shared/` (shared schemas and types)
- `@assets/` → `attached_assets/` (static assets)

**Design Benefits:**
- Type sharing between frontend and backend ensures consistency
- Centralized schema definitions using Drizzle-Zod for validation
- Clear separation of concerns between client and server code

## External Dependencies

### Third-Party Services

**Neon Database:**
- Serverless PostgreSQL database provider
- WebSocket-based connection pooling
- Environment variable: `DATABASE_URL`

**Session Management:**
- Connect-pg-simple for PostgreSQL-backed session storage
- Configurable session secret via environment variable

### UI Component Libraries

**Radix UI:**
- Comprehensive set of accessible, unstyled UI primitives
- Used for: accordions, dialogs, dropdowns, tooltips, navigation menus, popovers, and more
- Provides WCAG-compliant interactions and keyboard navigation

**Additional UI Dependencies:**
- `embla-carousel-react` for image carousels
- `cmdk` for command palette/search interfaces
- `react-day-picker` for date selection
- `lucide-react` and `react-icons` for icon systems

### Form Handling

**React Hook Form:**
- Performant form state management
- Integration with Zod via `@hookform/resolvers`
- Client-side validation using Drizzle-Zod generated schemas

### Utilities

**Date Handling:** `date-fns` for date formatting and manipulation

**Styling:**
- `tailwindcss` for utility-first CSS
- `class-variance-authority` for variant-based component styling
- `clsx` and `tailwind-merge` for conditional class composition

### Development Tools

**Replit-specific:**
- `@replit/vite-plugin-runtime-error-modal` for error overlays
- `@replit/vite-plugin-cartographer` for code mapping
- `@replit/vite-plugin-dev-banner` for development banners

**Build Tools:**
- `esbuild` for server-side bundling
- `tsx` for TypeScript execution in development
- `drizzle-kit` for database migrations and schema management

### Integration Considerations

**Microsoft Dynamics 365 Business Central:**
- Mentioned requirement for vendor registration integration
- Not yet implemented in current codebase
- Future integration point for procurement database synchronization