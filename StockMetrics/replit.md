# Stock Watchlist Application

## Overview

A real-time stock portfolio tracking application that allows users to monitor their watchlist with live market data, performance metrics across multiple timeframes, and P/E ratios. The application features a modern fintech-inspired interface with dark/light mode support, optimized for rapid data scanning and information clarity.

**Current Status**: Fully functional MVP with real-time stock data integration via Yahoo Finance API.

## Recent Changes

**October 3, 2025**: Application fully implemented and tested
- Integrated Yahoo Finance API for real-time stock data
- Implemented complete backend API with stock CRUD operations
- Connected frontend to backend with React Query
- All core features tested and working: add stocks, delete stocks, view real-time metrics
- Watchlist persists in memory during session

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server

**UI Component System**: 
- Utilizes shadcn/ui component library built on Radix UI primitives
- Implements a comprehensive design system with fintech-inspired aesthetics (documented in `design_guidelines.md`)
- Supports both dark and light themes with custom CSS variables for consistent styling
- Component path aliases configured via `@/` for improved import statements

**State Management**:
- TanStack Query (React Query) for server state management and data fetching
- Client-side state handled through React hooks
- Custom query client with automatic error handling and configurable refetch behavior

**Routing**: 
- wouter for lightweight client-side routing
- Single-page application structure with minimal route configuration

**Styling**:
- Tailwind CSS with custom configuration extending the base theme
- Custom color palette for data visualization (positive/negative changes, accent colors)
- Typography system using Inter for UI and JetBrains Mono for numeric data alignment

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**:
- RESTful API endpoints under `/api` prefix
- Endpoints for stock CRUD operations (GET all stocks, POST new stock, DELETE stock)
- Error handling middleware for consistent error responses

**Data Layer**:
- In-memory storage implementation (`MemStorage`) currently active for MVP
- Storage interface (`IStorage`) designed for easy swapping to persistent databases
- Watchlist data stored in memory (not persisted between sessions)
- Schema includes `watchlist_stocks` table with ticker, ID, and timestamp fields (ready for database migration)

**Design Pattern**: 
- Repository pattern with abstracted storage interface allows switching between in-memory and database storage without changing business logic
- Service layer pattern for stock data operations (`StockService`)

**Development Setup**:
- Vite middleware integration in development for HMR (Hot Module Replacement)
- Static file serving in production
- Request logging with duration tracking for API endpoints

### External Dependencies

**Stock Market Data API**:
- yahoo-finance2 library for real-time and historical stock data
- Fetches current prices, P/E ratios (trailing and forward), and daily changes
- Retrieves historical data for calculating weekly, monthly, YTD, and yearly performance metrics
- Individual error handling per stock to prevent cascade failures

**Database**: 
- Drizzle ORM configured for PostgreSQL via @neondatabase/serverless
- Connection string expected via `DATABASE_URL` environment variable
- Migration support configured through drizzle-kit
- Schema defined in `shared/schema.ts` for type safety across frontend and backend

**UI Component Libraries**:
- Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, tooltips, etc.)
- Embla Carousel for carousel functionality
- Lucide React for iconography
- class-variance-authority and clsx for dynamic className composition

**Form Handling**:
- React Hook Form for form state management
- Zod for schema validation with drizzle-zod integration
- @hookform/resolvers for connecting validation schemas to React Hook Form

**Session Management**:
- connect-pg-simple configured for PostgreSQL-based session storage (when database is used)

**Development Tools**:
- Replit-specific plugins for development banner, error overlay, and cartographer (code mapping)
- ESBuild for production server bundling
- TSX for TypeScript execution in development