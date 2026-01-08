# OrgStack System Architecture

```mermaid
graph TB
    subgraph "Frontend (Next.js)"
        UI[UI Components]
        Pages[Pages]
        Hooks[Custom Hooks]
        Middleware[Auth & Org Middleware]
    end

    subgraph "API Layer"
        API[API Routes]
        Auth[Auth.js]
        RBAC[RBAC System]
        OrgContext[Organization Context]
    end

    subgraph "Data Layer"
        Prisma[Prisma ORM]
        PG[(PostgreSQL)]
        RLS[Row Level Security]
    end

    subgraph "External Services"
        Stripe[Stripe Billing]
        OAuth[OAuth Providers]
    end

    %% Frontend connections
    UI --> Pages
    Pages --> API
    UI --> Hooks
    Hooks --> API
    Middleware --> Auth
    Middleware --> OrgContext

    %% API Layer connections
    API --> Prisma
    API --> RBAC
    API --> Auth
    Auth --> OAuth
    RBAC --> OrgContext
    API --> Stripe

    %% Data Layer connections
    Prisma --> PG
    RLS --> PG
    OrgContext --> RLS

    %% Data flow annotations
    classDef primary fill:#2563eb,stroke:#1d4ed8,color:white
    classDef secondary fill:#4b5563,stroke:#374151,color:white
    classDef database fill:#059669,stroke:#047857,color:white
    classDef external fill:#7c3aed,stroke:#6d28d9,color:white

    class UI,Pages,Hooks,Middleware primary
    class API,Auth,RBAC,OrgContext secondary
    class Prisma,PG,RLS database
    class Stripe,OAuth external
```

## Component Details

### Frontend Layer
- **UI Components**: Reusable React components with role-based visibility
- **Pages**: Next.js app router pages with server-side rendering
- **Custom Hooks**: React hooks for auth, org context, and permissions
- **Middleware**: Request pipeline for auth and org context injection

### API Layer
- **API Routes**: Next.js API routes with org-scoped endpoints
- **Auth.js**: Authentication system with OAuth providers
- **RBAC System**: Role-based access control enforcement
- **Organization Context**: Tenant context management

### Data Layer
- **Prisma ORM**: Type-safe database access with org filtering
- **PostgreSQL**: Primary database with row-level security
- **Row Level Security**: Enforces tenant isolation at database level

### External Services
- **Stripe Billing**: Subscription and payment processing
- **OAuth Providers**: Third-party authentication providers

## Key Security Features

1. **Multi-Tenant Isolation**
   - Organization ID required for all data access
   - Row-level security in PostgreSQL
   - Middleware validation of org context

2. **Authentication & Authorization**
   - JWT-based session management
   - Role-based permission checks
   - Server-side enforcement of access control

3. **Data Protection**
   - Database-level tenant isolation
   - Input validation and sanitization
   - CSRF protection
   - Secure session handling

## Request Flow

1. Client makes request to Next.js page/API
2. Middleware validates authentication
3. Organization context is resolved
4. RBAC checks permissions
5. Prisma queries include org filtering
6. Row-level security provides final verification
7. Response is filtered based on permissions
