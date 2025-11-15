# Enchanted Realm - 3D Exploration Game

## Overview

Enchanted Realm is a 3D exploration game built with React Three Fiber where players navigate a magical world, collect mystical items (crystals, orbs, and runes), discover hidden secrets, and complete quests. The game features an immersive 3D environment with various biomes, NPCs, locked gates, and a comprehensive quest system.

The application is a full-stack TypeScript project using Express for the backend and React with Three.js for the frontend, designed to run on Replit's platform.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript and Vite as the build tool

**3D Graphics Engine**: 
- React Three Fiber (@react-three/fiber) - React renderer for Three.js
- React Three Drei (@react-three/drei) - Helpful utilities and abstractions for R3F
- React Three Postprocessing - Visual effects and post-processing
- Supports GLSL shaders via vite-plugin-glsl

**UI Components**: 
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- shadcn/ui component library pattern

**State Management**:
- Zustand for global state with subscribeWithSelector middleware
- Separate stores for different concerns:
  - `useExploration` - Game phase, collectibles, and secrets
  - `useAudio` - Sound effects and background music management
  - `useQuests` - Quest system with objectives and rewards
  - `useGame` - Basic game phase management
  - Save/load functionality via localStorage

**Routing**: Client-side only (SPA), with minimal routing infrastructure

**Input Handling**: 
- Keyboard controls via @react-three/drei's KeyboardControls
- WASD and Arrow keys for player movement

### Backend Architecture

**Framework**: Express.js with TypeScript

**Server Structure**:
- `server/index.ts` - Main server entry point with middleware setup
- `server/routes.ts` - API route registration (currently minimal)
- `server/storage.ts` - Data storage abstraction layer
- `server/vite.ts` - Vite development server integration

**Development Mode**: Vite middleware for HMR and development features

**Production Mode**: Static file serving from compiled `dist/public` directory

**API Design**: RESTful endpoints prefixed with `/api` (infrastructure in place, minimal implementation)

### Data Storage Solutions

**Current Implementation**: In-memory storage via `MemStorage` class
- Simple Map-based storage for users
- Implements `IStorage` interface for future database migration
- No data persistence across server restarts

**Database Configuration**: 
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts`
- Neon serverless database client (@neondatabase/serverless)
- Migration support via drizzle-kit
- Database credentials via `DATABASE_URL` environment variable

**Schema Structure**:
- Users table with id, username, and password fields
- Zod validation schemas for type safety

**Storage Interface Design**: 
- Abstract `IStorage` interface allows swapping implementations
- Currently implements basic CRUD operations for users
- Ready for database implementation without changing application code

### External Dependencies

**Database & ORM**:
- PostgreSQL (via Neon serverless)
- Drizzle ORM for type-safe database queries
- drizzle-zod for schema validation

**3D Graphics & Rendering**:
- Three.js (via React Three Fiber)
- @react-three/drei for 3D utilities
- @react-three/postprocessing for visual effects

**UI Framework**:
- Radix UI component primitives (18+ different component packages)
- Tailwind CSS for styling
- class-variance-authority for component variants
- cmdk for command palette functionality

**Development Tools**:
- Vite for build tooling and dev server
- TypeScript for type safety
- tsx for TypeScript execution
- esbuild for server bundling
- @replit/vite-plugin-runtime-error-modal for error handling

**Data Fetching**:
- TanStack Query (@tanstack/react-query) for server state management

**Audio**:
- Native HTML5 Audio API for background music and sound effects
- MP3, OGG, and WAV format support

**Additional Utilities**:
- date-fns for date manipulation
- nanoid for unique ID generation
- clsx and tailwind-merge for className management
- Fontsource Inter for typography

**Asset Loading**:
- Support for GLTF/GLB 3D models
- Texture loading for environment materials
- Font loading (Inter typeface)