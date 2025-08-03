# Sinop Mola Otel - Hotel Reservation System

## Overview

This is a full-stack hotel reservation system for Sinop Mola Otel, a Turkish hotel offering wellness packages and nature-based experiences. The application provides a comprehensive booking interface where customers can browse 5 different vacation packages (Wellness, Family, Gastronomy, Adventure, and Art), select room types, choose dates, and make reservations. The system features a modern, responsive design with authentic Sinop photography, detailed 5-day program schedules, room selection, guest management, and reservation processing capabilities.

## Recent Changes (January 2025)

- ✓ Implemented complete reservation system with 5 vacation packages
- ✓ Added authentic Sinop harbor photo as hero background image
- ✓ Updated all 5 packages with authentic Sinop photos:
  - Wellness: Yoga in lavender field
  - Family: Family walking together
  - Gastronomy: Traditional Sinop mantısı
  - Adventure: Erfelek waterfalls climbing
  - Art & Inspiration: Historic Sinop Castle
- ✓ Modified photo gallery to show single image per package (larger display)
- ✓ All packages feature accurate pricing and detailed 5-day programs
- ✓ Complete reservation system with room selection and guest management
- ✓ Updated contact information with authentic Otel Mola details (address, phone, email)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools:**
- **React 18** with TypeScript for the user interface
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query** for server state management and API caching

**UI Component System:**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for styling with CSS custom properties for theming
- **Class Variance Authority (CVA)** for component variant management
- Custom theme system with ocean, Turkish red, and warm gold color palette

**State Management:**
- React hooks for local component state
- TanStack Query for server state and API data caching
- Custom toast system for user notifications

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript for the REST API
- **ESM modules** throughout the application
- Custom middleware for request logging and error handling

**API Design:**
- RESTful endpoints for reservation management (`/api/reservations`)
- Structured error responses with proper HTTP status codes
- Request validation using Zod schemas
- CRUD operations for reservation entities

**Development Environment:**
- **Vite middleware integration** for development with HMR
- **Static file serving** for production builds
- **Request logging** with response time tracking

### Data Storage Solutions

**Database:**
- **PostgreSQL** as the primary database (configured via Drizzle)
- **Neon Database** serverless PostgreSQL for cloud deployment
- **Connection pooling** via `@neondatabase/serverless`

**ORM & Schema:**
- **Drizzle ORM** for type-safe database operations
- **Drizzle-Zod** for automatic schema validation
- Shared schema definitions between client and server
- Database migrations managed through Drizzle Kit

**Temporary Storage:**
- **In-memory storage** implementation for development/testing
- Interface-based storage abstraction for easy swapping between implementations

### Authentication and Authorization

Currently uses a simple session-based approach with no complex authentication system implemented. The application is designed for public access with basic reservation management.

### External Dependencies

**Core Runtime:**
- **Node.js** with ES modules
- **TypeScript** for type safety across the entire stack

**Database Services:**
- **Neon Database** - Serverless PostgreSQL hosting
- **Drizzle Kit** - Database migrations and schema management

**UI Component Libraries:**
- **Radix UI** - Comprehensive set of unstyled UI primitives
- **Lucide React** - Icon library
- **Embla Carousel** - Carousel/slider functionality
- **React Day Picker** - Date selection components

**Development Tools:**
- **ESBuild** - Fast JavaScript bundler for production builds
- **PostCSS** with Autoprefixer for CSS processing
- **Replit integration** - Development environment and deployment platform

**Utility Libraries:**
- **date-fns** - Date manipulation and formatting
- **clsx** & **tailwind-merge** - Conditional class name utilities
- **react-hook-form** with Hookform resolvers for form management
- **zod-validation-error** - Enhanced error messaging for Zod validation

The application follows a monorepo structure with shared TypeScript configurations and path aliases, enabling code reuse between client and server while maintaining clear separation of concerns.