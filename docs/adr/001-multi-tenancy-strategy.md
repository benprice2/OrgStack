# ADR 001: Multi-Tenancy Strategy

## Status
Accepted

## Context
OrgStack needs to support multiple organizations (tenants) with strict data isolation. We need to decide between:
1. Separate databases per tenant
2. Shared database with schema-based isolation
3. Shared database with row-level security

## Decision
We will use a shared database with row-level security (RLS) approach where:
- Every table includes an `organizationId` column
- All queries are scoped to the active organization
- Middleware enforces organization context on all requests
- Prisma handles the organization filtering automatically

## Consequences

### Advantages
- Simpler infrastructure (single database)
- Easier maintenance and updates
- Cost-effective for small to medium organizations
- Simplified backup and restore
- Better resource utilization

### Disadvantages
- Must be extremely careful with queries to prevent data leaks
- Limited customization per tenant
- Potential for noisy neighbor issues
- Need robust middleware to enforce isolation

## Implementation Details

### Database Schema
- All business tables include `organizationId` foreign key
- Indexes on `organizationId` for performance
- Prisma middleware to inject organization context

### Application Layer
- Organization context middleware
- RBAC integrated with organization roles
- Validation to prevent cross-org access
- Error handling for unauthorized access
