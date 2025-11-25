# Samuel Ebbah's Portfolio

## Overview

This is a personal portfolio website for Samuel Ebbah, a full-stack web and mobile app developer. The application showcases professional experience, projects, services, and client testimonials through a modern, single-page design. Built as a React-based single-page application with Express backend, it features a dark theme with bold red accents (#DC2626) and emphasizes clean, professional presentation of development work.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing, though the application is primarily single-page with smooth scroll navigation between sections.

**UI Component Library**: shadcn/ui components built on Radix UI primitives, providing accessible, customizable components following the "New York" style variant.

**Styling**: 
- Tailwind CSS for utility-first styling
- Custom CSS variables for theming (defined in `index.css`)
- Dark mode by default with HSL-based color system
- Design system emphasizes red (#DC2626) primary color against dark backgrounds
- Custom decorative SVG brushstroke elements for visual interest

**State Management**: TanStack Query (React Query) v5 for server state management with infinite stale time and disabled refetching.

**Project Structure**:
- `/client/src/components/` - Reusable UI components and page sections
- `/client/src/pages/` - Route-level page components
- `/client/src/components/ui/` - shadcn/ui base components
- `/client/src/hooks/` - Custom React hooks
- `/client/src/lib/` - Utility functions and query client configuration

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development vs Production**:
- Development mode uses Vite middleware for HMR and live reloading
- Production mode serves pre-built static assets from `/dist/public`
- Separate entry points: `server/index-dev.ts` and `server/index-prod.ts`

**API Structure**: RESTful API endpoints prefixed with `/api` (routes defined in `server/routes.ts`).

**Data Layer**: 
- Storage abstraction interface (`IStorage`) allowing for different implementations
- Current implementation uses in-memory storage (`MemStorage`)
- Designed to be swappable with database-backed storage

**Logging**: Custom request logging middleware tracking API response times and payloads.

### Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL.

**Database Provider**: Neon Database serverless PostgreSQL (via `@neondatabase/serverless`).

**Schema Location**: `/shared/schema.ts` contains Drizzle table definitions and Zod validation schemas.

**Migrations**: Managed via Drizzle Kit with output to `/migrations` directory.

**Current Schema**: Minimal user table with id, username, and password fields (appears to be boilerplate, not actively used in portfolio context).

**Design Decision**: Database infrastructure is set up but the portfolio currently functions without database persistence, using in-memory storage. This allows for future expansion to include features like contact form submissions, admin panel, or dynamic content management.

### Build System

**Build Tool**: Vite for frontend bundling with React plugin.

**TypeScript**: Strict mode enabled with path aliases for clean imports (@/, @shared/, @assets/).

**Asset Handling**: 
- Static assets referenced via Vite's asset import system
- Generated images stored in `/attached_assets/generated_images/`
- Favicon and fonts loaded from public directory

**Production Build**:
- Frontend: Vite builds to `/dist/public`
- Backend: esbuild bundles server to `/dist/index.js` in ESM format
- Both builds run via npm scripts

### Development Workflow

**Hot Module Replacement**: Vite provides HMR in development with runtime error overlay.

**Development Plugins**: 
- Replit-specific plugins for cartographer and dev banner (only in Replit environment)
- Runtime error modal for improved debugging experience

**Type Checking**: Standalone TypeScript compilation via `npm run check`.

**Environment Variables**: `DATABASE_URL` required for Drizzle configuration.

## External Dependencies

### UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible component primitives (accordion, dialog, dropdown, popover, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI following design system conventions
- **Lucide React**: Icon library for UI elements

### Form and Validation
- **React Hook Form**: Form state management with `@hookform/resolvers`
- **Zod**: Schema validation integrated with Drizzle via `drizzle-zod`

### Styling and Animation
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **clsx & tailwind-merge**: Conditional and merged class names
- **Embla Carousel**: Carousel component library

### State Management
- **TanStack Query**: Async state management and caching

### Database
- **Neon Database**: Serverless PostgreSQL provider
- **Drizzle ORM**: TypeScript ORM with type-safe queries
- **pg**: PostgreSQL client (via Neon serverless adapter)

### Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing library

### Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: JavaScript bundler for production server
- **tsx**: TypeScript execution for development server
- **PostCSS & Autoprefixer**: CSS processing
- **Replit Plugins**: Development experience enhancements for Replit environment

### Design Assets
Generated image assets for portfolio sections (profile photo, project mockups, workflow diagrams) stored in `/attached_assets/generated_images/`.