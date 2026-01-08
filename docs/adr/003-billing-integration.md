# ADR 003: Billing Integration

## Status
Accepted

## Context
OrgStack needs a reliable billing system that supports:
- Multiple subscription tiers
- Usage-based limits
- Automatic payments
- Plan upgrades/downgrades

## Decision
We will use Stripe for billing with the following setup:
- Products represent subscription tiers (Free, Pro, Team)
- Feature flags and limits tied to subscription plans
- Stripe Customer = Organization
- Webhook handling for subscription events

## Consequences

### Advantages
- Industry-standard billing provider
- Robust API and documentation
- Handles complex billing scenarios
- Good developer experience
- Automatic invoice handling

### Disadvantages
- Transaction fees
- Webhook complexity
- Need to handle failed payments
- Must maintain test/live environments

## Implementation Details

### Subscription Plans
```typescript
enum Plan {
  FREE = "free",
  PRO = "pro",
  TEAM = "team"
}

interface PlanLimits {
  maxProjects: number;
  maxUsers: number;
  features: string[];
}

const planLimits: Record<Plan, PlanLimits> = {
  FREE: {
    maxProjects: 3,
    maxUsers: 5,
    features: ["basic"],
  },
  PRO: {
    maxProjects: 10,
    maxUsers: 20,
    features: ["basic", "advanced"],
  },
  TEAM: {
    maxProjects: Infinity,
    maxUsers: Infinity,
    features: ["basic", "advanced", "enterprise"],
  },
};
```

### Webhook Handling
- Stripe webhooks for subscription updates
- Handle subscription created/updated/deleted
- Update organization subscription status
- Enforce usage limits on plan changes
- Send email notifications for billing events

### Security Considerations
- Secure webhook endpoints
- Validate webhook signatures
- Handle idempotency
- Secure storage of Stripe keys
- Regular reconciliation of subscription data
