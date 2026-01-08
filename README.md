# OrgStack - Multi-Tenant SaaS Platform

OrgStack is a production-grade multi-tenant SaaS application that demonstrates modern B2B SaaS architecture patterns. It showcases how to build and structure a real-world SaaS product with organization-based multi-tenancy, role-based access control, and tiered billing.

## Core Features

### Multi-Tenancy
- Users can belong to multiple organizations
- Complete tenant data isolation using row-level security
- Organization-specific data access and permissions

### Role-Based Access Control (RBAC)
- Granular permission system with role hierarchy
- Built-in roles: OWNER, ADMIN, MEMBER
- Permission-based feature access

### Subscription Management
- Tiered pricing plans (Free, Pro, Team)
- Stripe integration for billing
- Usage limits and feature gates per plan

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Radix UI Components

### Backend
- PostgreSQL (with row-level security)
- Prisma ORM
- NextAuth.js
- Stripe API

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- Stripe Account (for billing features)

### Environment Setup
1. Clone the repository
2. Copy `.env.example` to `.env.local`
3. Configure environment variables:
   ```env
   DATABASE_URL="postgresql://..."
   NEXTAUTH_SECRET="your-secret"
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

### Installation
```bash
# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

## Project Structure

```
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   └── organizations/# Organization-specific components
│   ├── lib/             # Utility functions and configurations
│   │   ├── auth.ts      # Authentication configuration
│   │   ├── prisma.ts    # Database client
│   │   └── rbac.ts      # Role-based access control
│   └── types/           # TypeScript type definitions
├── prisma/
│   └── schema.prisma    # Database schema
└── public/             # Static assets
```

## Architecture

### Multi-Tenancy Strategy
- Shared database with row-level tenant isolation
- Organization ID required for all data access
- Middleware-enforced tenant context

### Authentication Flow
1. User signs in with OAuth provider
2. Session includes user and active organization
3. Organization context maintained across requests

### Authorization
- Role-based permissions system
- Server-side permission enforcement
- UI components adapt to user permissions

## Development

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch
- `feature/*`: New features
- `fix/*`: Bug fixes

### Testing
```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

## Deployment

OrgStack is designed to be deployed on Vercel with a PostgreSQL database:

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy!

## License

MIT License - See [LICENSE](LICENSE) for details
