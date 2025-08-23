# replit.md

## Overview

This is a modern full-stack React application for a forex card service provider. The application features a professional landing page showcasing forex card products with different tiers (Travel, Business, Premium), benefits, features, and an application process guide. It's built with a clean, modern design using a teal color scheme and professional forex card visualizations.

The application uses a full-stack TypeScript architecture with React frontend, Express backend, PostgreSQL database with Drizzle ORM, and shadcn/ui components for a polished user interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **Request Logging**: Custom middleware for API request/response logging
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reloading with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL configured through environment variables
- **ORM**: Drizzle ORM with type-safe database operations
- **Schema Management**: Shared schema definitions between client and server
- **Migrations**: Drizzle Kit for database schema migrations
- **Development Storage**: In-memory storage class for development/testing

### Authentication and Authorization
- **User Schema**: Basic user model with username/password fields
- **Session Storage**: PostgreSQL session storage with connect-pg-simple
- **Storage Interface**: Abstracted storage interface supporting multiple implementations (memory and database)

### External Dependencies
- **Database Provider**: Configured for Neon Database serverless PostgreSQL
- **UI Framework**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Icons**: Lucide React icons and React Icons for social media
- **Development Tools**: ESBuild for production builds, TSX for TypeScript execution
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer

The application follows a monorepo structure with shared TypeScript definitions, clean separation of concerns between client and server code, and a modern development workflow optimized for Replit's environment.