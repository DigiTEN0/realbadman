# Dutch Roofing Company Website

## Overview

This is a professional Dutch roofing company website built as a full-stack application. It serves as a lead generation and customer engagement platform for roofing services in the Netherlands. The site features a public-facing marketing website with service listings, contact forms, reviews, and an admin dashboard for managing site settings and contact submissions.

**Key Features:**
- Multi-service roofing business showcase
- Contact form and quote request system
- Admin dashboard for content management
- Responsive design optimized for Dutch market
- Integration with WhatsApp and Google Maps

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18 with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **UI Components:** Shadcn/ui component library with Radix UI primitives
- **Styling:** Tailwind CSS with custom design system
- **State Management:** TanStack Query (React Query) for server state
- **Forms:** React Hook Form with Zod validation

**Design System:**
- Custom theme based on "New York" Shadcn variant
- Typography: Inter (body) and Poppins (headings) from Google Fonts
- Color scheme: Neutral base with customizable primary colors
- Responsive breakpoints: mobile-first approach (md: 768px, lg: 1024px)
- Consistent spacing system using Tailwind's spacing scale

**Key Architectural Decisions:**
- Component-based architecture with reusable UI primitives
- Separation of page components from shared UI components
- Co-located styles using Tailwind utility classes
- Type-safe API communication using TypeScript interfaces

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database ORM:** Drizzle ORM
- **Session Management:** Express-session with MemoryStore (development)
- **Build Tool:** esbuild for production bundling

**API Design:**
- RESTful API endpoints under `/api/*` namespace
- Session-based authentication for admin dashboard
- JSON request/response format
- Centralized error handling

**Data Layer:**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based storage abstraction (`IStorage`) for easy database swapping
- Three main data models: Users, SiteSettings, ContactSubmissions
- Schema definitions using Drizzle ORM with Zod validation

**Session Architecture:**
- Cookie-based sessions with 7-day expiration
- HTTP-only cookies for security
- Secure flag enabled in production
- Memory-based session store (suitable for single-instance deployments)

**Rationale:** The in-memory storage approach allows rapid development and testing without database setup. The interface-based design (`IStorage`) enables seamless migration to PostgreSQL or other databases by implementing the interface with actual database queries.

### Application Structure

**Monorepo Layout:**
- `client/` - React frontend application
- `server/` - Express backend application  
- `shared/` - Shared types and schemas between frontend/backend
- `attached_assets/` - Static assets (images)

**Route Mapping:**
- `/` - Public home page
- `/diensten/:id` - Service detail pages
- `/login` - Admin login
- `/dashboard` - Admin dashboard (protected)
- `/api/*` - Backend API endpoints

### Development Workflow

**Build Process:**
- Vite for frontend development and production builds
- Hot Module Replacement (HMR) for fast development
- TypeScript compilation with strict mode
- Separate build outputs: `dist/public` (frontend), `dist` (backend)

**Development Server:**
- Vite dev server proxied through Express
- Single port deployment (Express serves both API and frontend)
- Request logging middleware for API calls
- Development-only error overlays and debugging tools

## External Dependencies

### Third-Party Services

**Google Fonts:**
- Inter font family (weights: 400, 500, 600, 700)
- Poppins font family (weights: 600, 700)
- Loaded via CDN with preconnect optimization

**Google Maps:**
- Embedded maps using Google Maps Embed API
- API key configured for map display
- Used for business location visualization

**WhatsApp Business:**
- Click-to-chat integration using `wa.me` links
- Floating WhatsApp button for direct customer contact
- Phone number format: international format without special characters

### Database

**Current Setup:**
- In-memory data storage for development
- Drizzle ORM configured for PostgreSQL migration path

**Database Schema (prepared for PostgreSQL):**
- `users` - Admin users with email/password authentication
- `site_settings` - Customizable business information (single record)
- `contact_submissions` - Customer inquiries and quote requests

**Configuration:**
- Drizzle Kit configured with `drizzle.config.ts`
- Connection via `DATABASE_URL` environment variable
- Migration files output to `./migrations`
- Uses `@neondatabase/serverless` driver

**Migration Path:** The application is designed to easily switch from in-memory storage to PostgreSQL by:
1. Provisioning a database and setting `DATABASE_URL`
2. Running `npm run db:push` to create schema
3. Updating the storage implementation to use Drizzle queries instead of Maps

### UI Component Libraries

**Radix UI:**
- Comprehensive set of unstyled, accessible UI primitives
- Components include: Accordion, Dialog, Dropdown, Select, Toast, etc.
- Provides accessibility and keyboard navigation out-of-the-box

**Shadcn/ui:**
- Pre-styled components built on Radix UI
- Customized with Tailwind CSS
- Copy-paste component model (not npm package)
- Configured via `components.json`

**Additional Libraries:**
- `class-variance-authority` - Type-safe component variants
- `cmdk` - Command menu component
- `embla-carousel-react` - Carousel functionality
- `lucide-react` - Icon library
- `react-icons` - Additional icons (social media)

### Development Tools

**Replit Integration:**
- `@replit/vite-plugin-runtime-error-modal` - Error overlays
- `@replit/vite-plugin-cartographer` - Code mapping
- `@replit/vite-plugin-dev-banner` - Development banner

**Build Tools:**
- Vite 5.x with React plugin
- PostCSS with Tailwind CSS and Autoprefixer
- TypeScript compiler with strict checking
- esbuild for fast production builds