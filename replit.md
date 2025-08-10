# Instagram Clone

## Overview

This is a full-stack Instagram clone built with modern web technologies. The application replicates core Instagram features including user profiles, posts with images and captions, stories, likes, comments, and a mobile-first responsive design. The project uses a React frontend with shadcn/ui components, an Express.js backend, and PostgreSQL database with Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.
Deployment preference: Netlify deployment setup completed.

## System Architecture

### Frontend Architecture
The frontend is built as a single-page application (SPA) using React with TypeScript. The application follows a component-based architecture with:

- **UI Framework**: React with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom Instagram-inspired color scheme and variables
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Mobile-First Design**: Responsive layout optimized for mobile devices with Instagram-like UI patterns

The component structure includes reusable UI components, page components, and feature-specific components like PostCard, StoriesSection, and modal components for different interactions.

### Backend Architecture
The backend follows a RESTful API design using Express.js:

- **Server Framework**: Express.js with TypeScript for type safety
- **API Design**: RESTful endpoints for CRUD operations on posts, stories, users, likes, and comments
- **Storage Layer**: Abstracted storage interface allowing for different implementations (currently includes MemStorage for in-memory storage)
- **Request Handling**: Middleware for JSON parsing, URL encoding, and request/response logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Database Design
The application uses PostgreSQL with Drizzle ORM for type-safe database operations:

- **Schema Definition**: Shared schema definitions between client and server using Drizzle and Zod
- **Tables**: Users, posts, stories, likes, and comments with proper foreign key relationships
- **Type Safety**: Full TypeScript integration with database schema validation
- **Migration Support**: Drizzle Kit for database migrations and schema changes

The database schema supports core Instagram features:
- User profiles with follower/following counts
- Posts with images, captions, and engagement metrics
- Stories with view tracking
- Like and comment systems with user relationships

### Development and Build System
- **Build Tool**: Vite for fast development and optimized production builds
- **Package Management**: npm with lockfile for consistent dependencies
- **TypeScript Configuration**: Strict type checking with path mapping for clean imports
- **Development Server**: Hot module replacement and error overlay for development experience

### Deployment Architecture
The application is configured for deployment to Netlify with the following setup:

- **Frontend**: Static build deployed to Netlify's CDN
- **Backend**: Converted to Netlify Functions (serverless architecture)
- **Storage**: In-memory storage suitable for demo/development (production would use external database)
- **Configuration**: netlify.toml, _redirects, and _headers files for proper routing and security
- **API Endpoints**: All Express routes converted to individual Netlify Functions with CORS support

Deployment files:
- `netlify/functions/`: Serverless functions replacing Express routes
- `netlify.toml`: Build and redirect configuration
- `DEPLOY.md`: Complete deployment instructions
- `_headers`: Security and CORS headers
- `_redirects`: SPA routing and API endpoint redirects

## External Dependencies

### Database and ORM
- **PostgreSQL**: Primary database using Neon Database serverless PostgreSQL
- **Drizzle ORM**: Type-safe database toolkit with schema validation
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **shadcn/ui**: Modern React component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

### State Management and API
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for runtime type checking

### Development Tools
- **Vite**: Build tool with plugins for React and development enhancements
- **TypeScript**: Static type checking throughout the application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment integration with Replit-specific plugins