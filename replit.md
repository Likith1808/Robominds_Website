# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### ROBOMINDS SCHOOL Website (`artifacts/robominds-school`)
- **Type**: React + Vite frontend (no backend)
- **Preview path**: `/`
- **Description**: Complete school website for ROBOMINDS SCHOOL, Bhavanipuram, RC Puram, Hyderabad
- **Pages**: Home, About Us, Admissions, Academics, Student Life, Gallery, Events, Parents Corner, Contact Us
- **Color palette**: Deep Navy Blue (#1B3A6B) primary, Warm Orange/Amber (#F4762A) accent, Sky Blue secondary
- **Key components**: Navbar, Footer, WhatsAppButton, PageBanner, EnquiryForm
- **Features**: Sticky navbar with announcement bar, hero slideshow, enquiry modal, WhatsApp floating button, Google Maps embed
