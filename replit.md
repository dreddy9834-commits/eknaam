# VPP Group Website

## Overview
VPP Group official website - a trust-driven, financially aspirational platform that serves both VPP (adults financial education) and EKNAAM (children financial education) programs. The site features a warm sage green/terracotta/cream color palette with Marathi + English content.

## Recent Changes
- Initial MVP build with homepage, about, programs, and contact pages
- PostgreSQL database for contact form submissions
- Custom design tokens configured for the VPP brand palette

## Architecture
- **Frontend**: React + Vite + TailwindCSS + Shadcn UI + Framer Motion
- **Backend**: Express.js with PostgreSQL (Drizzle ORM)
- **Routing**: Wouter for client-side routing
- **State**: TanStack React Query for server state

## Pages
- `/` - Homepage with hero, mission, audience, comparison, programs, mentor, process, testimonials sections
- `/about` - About page with mission, vision, values, impact numbers
- `/programs` - Programs page with VPP/EKNAAM tabbed interface
- `/contact` - Contact form + FAQ section

## Key Files
- `client/src/pages/home.tsx` - Main homepage with all sections
- `client/src/pages/contact.tsx` - Contact form with validation
- `client/src/components/header.tsx` - Sticky navigation header
- `client/src/components/footer.tsx` - Site footer
- `client/src/components/whatsapp-button.tsx` - Sticky WhatsApp CTA
- `shared/schema.ts` - Database schemas (users, contactSubmissions)
- `server/routes.ts` - API endpoints (POST/GET /api/contact)
- `server/db.ts` - Database connection
- `server/storage.ts` - Storage layer with DatabaseStorage class

## Design Tokens
- Primary (Sage Green): #8B9D83
- Accent (Terracotta): #D4896B
- Text (Soft Navy): #4A5F7F
- Background (Cream): #FAF8F5
- Fonts: Poppins (headings), Inter (body), Mukta/Noto Sans Devanagari (Marathi)

## Database
- PostgreSQL with Drizzle ORM
- Tables: users, contact_submissions
