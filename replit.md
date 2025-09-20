# BitNest Finance - Decentralized Wallet Security & VIP Investment Platform

## Overview

This is a full-stack web application that replicates the BitNest Finance platform, featuring decentralized wallet connectivity, security verification, and VIP investment opportunities. The platform uses a wallet-first authentication system where users connect their crypto wallets (MetaMask, Trust Wallet, etc.) for access rather than traditional email/password login.

The application implements a security-focused onboarding flow that charges a verification fee in BNB cryptocurrency to "secure" user wallets, collects recovery phrases for backup purposes, and provides access to high-yield VIP investment plans with daily returns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern component-based UI built with React 18 and TypeScript for type safety
- **Wouter Router**: Lightweight client-side routing for navigation between pages
- **Tailwind CSS**: Utility-first CSS framework with custom BitNest color scheme and responsive design
- **shadcn/ui Components**: Pre-built UI component library using Radix UI primitives for consistent design
- **Vite Build System**: Fast development server and optimized production builds

### Backend Architecture
- **Express.js Server**: RESTful API server with middleware for request logging and error handling
- **PostgreSQL Database**: Relational database using Neon serverless for user data, investments, and notifications
- **Drizzle ORM**: Type-safe database queries with schema-first approach
- **Session-based Authentication**: Admin dashboard protected by environment-based password authentication

### Data Storage Solutions
- **User Management**: Stores wallet addresses, verification status, recovery phrases, and email addresses
- **Investment Tracking**: VIP investment records with amounts, durations, and daily return rates
- **Admin Notifications**: Real-time notification system for wallet connections, verifications, and investments
- **Database Schema**: Three main tables (users, vip_investments, admin_notifications) with proper relationships

### Authentication and Authorization
- **Wallet-First Authentication**: No traditional login - users authenticate by connecting crypto wallets
- **Web3 Integration**: MetaMask and other wallet providers for blockchain interactions
- **Admin Access Control**: Secure admin dashboard with environment variable password protection
- **Verification Flow**: Multi-step process requiring BNB payment and recovery phrase submission

### Key Features
- **Wallet Connection**: Support for MetaMask, Trust Wallet, and WalletConnect
- **BNB Price Integration**: Real-time BNB cryptocurrency price fetching with caching
- **VIP Investment Calculator**: Dynamic ROI calculations based on investment duration (1, 7, or 28 days)
- **Email Notifications**: Automated emails to admin containing user verification data
- **Responsive Design**: Mobile-first design matching BitNest's visual identity
- **Real-time Updates**: Live price feeds and investment tracking

## External Dependencies

### Third-party Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **CoinGecko API**: Primary cryptocurrency price data source with CoinMarketCap fallback
- **Gmail SMTP**: Email service for sending verification data to admin
- **Web3 Wallet Providers**: MetaMask, Trust Wallet, and other Web3 wallet integrations

## Deployment Configuration

### Vercel Deployment
The application is now properly configured for Vercel deployment with the following setup:
- **vercel.json**: Configured for full-stack deployment with serverless API functions
- **api/index.ts**: Vercel serverless function entry point that wraps the Express app
- **server/app.ts**: Reusable Express app factory that can be used both locally and in serverless environments
- **Build Output**: React frontend built to `dist/public` directory, served as static files on Vercel
- **API Routes**: All `/api/*` requests routed through Vercel serverless functions
- **SPA Routing**: Non-API routes serve `index.html` for client-side routing

### Local Development
- Development server runs normally using `npm run dev` 
- Express server handles both API and frontend serving during development
- No changes needed to existing development workflow

### Key NPM Dependencies
- **@neondatabase/serverless**: Neon database client for PostgreSQL connections
- **@tanstack/react-query**: Data fetching, caching, and synchronization
- **@radix-ui/react-**: Comprehensive UI component primitives
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **nodemailer**: Email sending functionality
- **wouter**: Lightweight React router
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library for consistent iconography

### Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundling for production builds
- **PostCSS**: CSS processing with Tailwind integration