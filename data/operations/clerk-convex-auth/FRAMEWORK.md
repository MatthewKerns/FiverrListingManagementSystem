# Clerk + Convex Authentication Framework

**Version:** 1.0
**Last Updated:** 2025-10-26
**Service:** Clerk + Convex Auth Setup (P0 Development)
**Reference:** InfinityVault identity service

---

## Overview

This framework guides implementation of production-ready Clerk authentication with Convex backend integration.

**Packages:**
- **Basic:** Email + password + 1 social provider, ~8-10 hours
- **Standard:** Multi-provider + RBAC + webhook handling, ~16-20 hours
- **Premium:** Multi-tenancy + organizations + custom flows, ~28-35 hours

---

## Pre-Implementation Checklist

### Environment Setup
- [ ] **Clerk account created** (Production + Development environments)
- [ ] **Convex project initialized** (`npx convex dev`)
- [ ] **Next.js project** (App Router or Pages Router confirmed)
- [ ] **Environment variables ready** (.env.local template prepared)
- [ ] **Git branch created** (feature/clerk-convex-auth)

### Requirements Gathered
- [ ] **User types/roles:** [admin, user, guest, custom?]
- [ ] **Social providers:** [Google, GitHub, Discord, Microsoft, Apple?]
- [ ] **Multi-tenancy needed:** [Yes/No - affects data model]
- [ ] **Custom flows:** [Custom sign-up fields, custom redirect logic?]
- [ ] **Compliance:** [GDPR, HIPAA, SOC2 requirements?]

---

## Implementation Phases

### Phase 1: Basic Clerk Setup (All Packages)

#### 1.1 Install Dependencies
```bash
npm install @clerk/nextjs @clerk/clerk-sdk-node
npm install convex
```

#### 1.2 Configure Clerk Application
- [ ] Create Clerk application (Development)
- [ ] Enable email + password authentication
- [ ] Configure email templates (optional branding)
- [ ] Set redirect URLs (http://localhost:3000 for dev)
- [ ] Copy API keys to .env.local

#### 1.3 Set Up Next.js Middleware
```typescript
// middleware.ts
import { auth clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
```

#### 1.4 Wrap App with ClerkProvider
```typescript
// app/layout.tsx (App Router)
import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}
```

#### 1.5 Add Sign-In/Sign-Up Components
```typescript
// app/sign-in/[[...sign-in]]/page.tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn />
    </div>
  );
}

// app/sign-up/[[...sign-up]]/page.tsx  
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignUp />
    </div>
  );
}
```

#### 1.6 Add Protected Routes
```typescript
// app/dashboard/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect("/sign-in");
  }
  
  return <div>Protected Dashboard</div>;
}
```

---

### Phase 2: Convex Backend Integration (All Packages)

#### 2.1 Configure Convex Auth
```typescript
// convex/auth.config.ts
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex",
    },
  ],
};
```

#### 2.2 Set Up Convex Provider in Next.js
```typescript
// app/ConvexClientProvider.tsx
"use client";
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
```

#### 2.3 Create User Schema in Convex
```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    role: v.union(v.literal("admin"), v.literal("user"), v.literal("guest")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_email", ["email"]),
});
```

#### 2.4 Create Auth Helper Functions
```typescript
// convex/lib/auth.ts
import { Auth } from "convex/server";
import { QueryCtx, MutationCtx } from "./_generated/server";

export async function getUserByClerkId(
  ctx: QueryCtx | MutationCtx,
  clerkId: string
) {
  return await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
    .unique();
}

export async function requireAuth(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Unauthorized");
  }
  return identity;
}

export async function requireUser(ctx: QueryCtx | MutationCtx) {
  const identity = await requireAuth(ctx);
  const user = await getUserByClerkId(ctx, identity.subject);
  if (!user) {
    throw new Error("User not found in database");
  }
  return user;
}

export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const user = await requireUser(ctx);
  if (user.role !== "admin") {
    throw new Error("Admin access required");
  }
  return user;
}
```

#### 2.5 Create Protected Convex Functions
```typescript
// convex/users.ts
import { query, mutation } from "./_generated/server";
import { requireAuth, requireUser, requireAdmin } from "./lib/auth";

export const getCurrentUser = query({
  handler: async (ctx) => {
    const identity = await requireAuth(ctx);
    return await getUserByClerkId(ctx, identity.subject);
  },
});

export const updateProfile = mutation({
  args: { firstName: v.string(), lastName: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx);
    await ctx.db.patch(user._id, {
      firstName: args.firstName,
      lastName: args.lastName,
      updatedAt: Date.now(),
    });
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    await requireAdmin(ctx); // Admin only
    return await ctx.db.query("users").collect();
  },
});
```

---

### Phase 3: Webhook Integration (Standard & Premium)

#### 3.1 Create Webhook Endpoint
```typescript
// app/api/webhooks/clerk/route.ts
import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { api } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET to .env')
  }

  // Get headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing svix headers', { status: 400 })
  }

  // Get body
  const payload = await req.json()
  const body = JSON.stringify(payload);

  // Verify webhook signature
  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Webhook verification failed:', err);
    return new Response('Webhook verification failed', { status: 400 })
  }

  // Handle events
  const { id } = evt.data;
  const eventType = evt.type;

  if (eventType === 'user.created') {
    await fetchMutation(api.users.createUser, {
      clerkId: evt.data.id,
      email: evt.data.email_addresses[0].email_address,
      firstName: evt.data.first_name,
      lastName: evt.data.last_name,
      imageUrl: evt.data.image_url,
    });
  }

  if (eventType === 'user.updated') {
    await fetchMutation(api.users.updateUser, {
      clerkId: evt.data.id,
      email: evt.data.email_addresses[0].email_address,
      firstName: evt.data.first_name,
      lastName: evt.data.last_name,
      imageUrl: evt.data.image_url,
    });
  }

  if (eventType === 'user.deleted') {
    await fetchMutation(api.users.deleteUser, {
      clerkId: evt.data.id!,
    });
  }

  return new Response('Webhook processed', { status: 200 })
}
```

#### 3.2 Configure Webhook in Clerk Dashboard
- [ ] Go to Clerk Dashboard → Webhooks
- [ ] Add endpoint: https://yourdomain.com/api/webhooks/clerk
- [ ] Subscribe to events: user.created, user.updated, user.deleted
- [ ] Copy signing secret to CLERK_WEBHOOK_SECRET
- [ ] Test webhook with sample event

#### 3.3 Create Webhook Handler Mutations in Convex
```typescript
// convex/users.ts
export const createUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await getUserByClerkId(ctx, args.clerkId);
    if (existing) {
      console.log("User already exists, skipping creation");
      return existing._id;
    }

    const userId = await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
      imageUrl: args.imageUrl,
      role: "user", // Default role
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return userId;
  },
});

export const updateUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getUserByClerkId(ctx, args.clerkId);
    if (!user) {
      throw new Error("User not found");
    }

    await ctx.db.patch(user._id, {
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
      imageUrl: args.imageUrl,
      updatedAt: Date.now(),
    });
  },
});

export const deleteUser = mutation({
  args: { clerkId: v.string() },
  handler: async (ctx, args) {
    const user = await getUserByClerkId(ctx, args.clerkId);
    if (user) {
      await ctx.db.delete(user._id);
    }
  },
});
```

---

### Phase 4: Role-Based Access Control (Standard & Premium)

#### 4.1 Add Custom Metadata to Clerk
```typescript
// After user creation, set metadata via Clerk API
import { clerkClient } from "@clerk/nextjs/server";

await clerkClient.users.updateUserMetadata(userId, {
  publicMetadata: {
    role: 'user', // or 'admin', 'guest'
  },
});
```

#### 4.2 Sync Roles to Convex via Webhook
```typescript
// In webhook handler
if (eventType === 'user.created' || eventType === 'user.updated') {
  const role = evt.data.public_metadata?.role || 'user';
  await fetchMutation(api.users.syncUserRole, {
    clerkId: evt.data.id,
    role,
  });
}
```

#### 4.3 Create Permission Helpers
```typescript
// convex/lib/permissions.ts
export async function hasPermission(
  ctx: QueryCtx | MutationCtx,
  permission: "read:users" | "write:users" | "delete:users"
) {
  const user = await requireUser(ctx);
  
  const rolePermissions = {
    admin: ["read:users", "write:users", "delete:users"],
    user: ["read:users"],
    guest: [],
  };
  
  return rolePermissions[user.role].includes(permission);
}

export async function requirePermission(
  ctx: QueryCtx | MutationCtx,
  permission: "read:users" | "write:users" | "delete:users"
) {
  if (!(await hasPermission(ctx, permission))) {
    throw new Error(`Permission denied: ${permission}`);
  }
}
```

---

### Phase 5: Multi-Tenancy & Organizations (Premium Only)

#### 5.1 Enable Organizations in Clerk
- [ ] Enable organizations in Clerk Dashboard
- [ ] Configure organization membership roles
- [ ] Set up organization invitations

#### 5.2 Update Convex Schema for Organizations
```typescript
// convex/schema.ts
export default defineSchema({
  organizations: defineTable({
    clerkOrgId: v.string(),
    name: v.string(),
    slug: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_clerk_org_id", ["clerkOrgId"]),

  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    currentOrgId: v.optional(v.id("organizations")),
    // ... other fields
  }),

  orgMemberships: defineTable({
    userId: v.id("users"),
    orgId: v.id("organizations"),
    role: v.union(v.literal("admin"), v.literal("member")),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_org", ["orgId"]),
});
```

#### 5.3 Data Isolation Helpers
```typescript
// convex/lib/org.ts
export async function requireOrgMember(
  ctx: QueryCtx | MutationCtx,
  orgId: Id<"organizations">
) {
  const user = await requireUser(ctx);
  const membership = await ctx.db
    .query("orgMemberships")
    .withIndex("by_user", (q) => q.eq("userId", user._id))
    .filter((q) => q.eq(q.field("orgId"), orgId))
    .unique();

  if (!membership) {
    throw new Error("Not a member of this organization");
  }

  return { user, membership };
}

export async function requireOrgAdmin(
  ctx: QueryCtx | MutationCtx,
  orgId: Id<"organizations">
) {
  const { user, membership } = await requireOrgMember(ctx, orgId);
  
  if (membership.role !== "admin") {
    throw new Error("Organization admin access required");
  }

  return { user, membership };
}
```

---

## Quality Assurance Checklist

### Security
- [ ] **Server-side JWT validation** (not client-side trust)
- [ ] **Webhook signature verification** (prevents spoofing)
- [ ] **HTTPS enforced** (production only)
- [ ] **Secrets in environment variables** (not hardcoded)
- [ ] **Rate limiting** on auth endpoints (optional but recommended)
- [ ] **CORS configured** (not wide open)

### Functionality
- [ ] **Sign up flow works** (email + password)
- [ ] **Sign in flow works** (email + password)
- [ ] **Social sign-in works** (Google, GitHub, etc.)
- [ ] **Sign out works** (clears session)
- [ ] **Protected routes redirect** to sign-in
- [ ] **User data syncs** to Convex (webhook tested)
- [ ] **Role-based access works** (admin vs user)
- [ ] **Profile updates sync** (Clerk → Convex)

### Error Handling
- [ ] **Invalid credentials** show clear message
- [ ] **Webhook failures** logged (retry logic optional)
- [ ] **Unauthorized API calls** return 401
- [ ] **Missing users** handled gracefully
- [ ] **Network errors** don't crash app

### User Experience
- [ ] **Loading states** for auth operations
- [ ] **Error messages** user-friendly
- [ ] **Redirect after sign-in** to intended page
- [ ] **Remember intended destination** (returnUrl)
- [ ] **Mobile responsive** (Clerk UI)

---

## Testing Checklist

### Manual Testing
1. **Sign Up**
   - [ ] Email + password works
   - [ ] Google OAuth works (if enabled)
   - [ ] GitHub OAuth works (if enabled)
   - [ ] User appears in Convex database
   - [ ] User has correct role

2. **Sign In**
   - [ ] Email + password works
   - [ ] Social sign-in works
   - [ ] Wrong password shows error
   - [ ] Non-existent email shows error

3. **Protected Routes**
   - [ ] Unauthenticated users redirected to sign-in
   - [ ] Authenticated users can access
   - [ ] Return URL works after sign-in

4. **RBAC** (Standard/Premium)
   - [ ] Admin can access admin routes
   - [ ] Regular user cannot access admin routes
   - [ ] Permissions enforced in Convex functions

5. **Webhooks** (Standard/Premium)
   - [ ] User created in Clerk → synced to Convex
   - [ ] User updated in Clerk → synced to Convex
   - [ ] User deleted in Clerk → removed from Convex

### Automated Testing
```typescript
// Example test
import { test, expect } from '@playwright/test';

test('sign up and access protected page', async ({ page }) => {
  await page.goto('/sign-up');
  await page.fill('[name=emailAddress]', 'test@example.com');
  await page.fill('[name=password]', 'TestPassword123!');
  await page.click('button[type=submit]');
  
  // Should redirect to dashboard after sign-up
  await expect(page).toHaveURL('/dashboard');
  
  // Should see user content
  await expect(page.locator('[data-testid=user-email]')).toHaveText('test@example.com');
});
```

---

## Common Issues & Solutions

### Issue: Webhook Not Receiving Events
**Symptoms:** Users sign up but don't appear in Convex database
**Solutions:**
1. Check Clerk Dashboard → Webhooks → Event Logs for failures
2. Verify webhook URL is accessible (use ngrok for local dev)
3. Confirm signing secret matches CLERK_WEBHOOK_SECRET
4. Check webhook handler logs for errors

### Issue: "Unauthorized" on Protected Convex Functions
**Symptoms:** `ctx.auth.getUserIdentity()` returns null
**Solutions:**
1. Verify JWT issuer domain matches Clerk domain
2. Check convex/auth.config.ts is correct
3. Ensure ConvexProviderWithClerk wraps app
4. Check browser cookies (clear if stale)

### Issue: Infinite Redirect Loop
**Symptoms:** Sign-in redirects to sign-in again
**Solutions:**
1. Check middleware matcher doesn't protect sign-in routes
2. Verify sign-in path in Clerk Dashboard matches code
3. Check for conflicting redirect logic

---

## Deliverable Checklist

### Code
- [ ] **All auth files committed** to Git
- [ ] **Environment variables documented** in .env.example
- [ ] **Tests passing** (manual + automated)
- [ ] **No hardcoded secrets** in code

### Documentation
- [ ] **Setup guide** (README.md updated)
- [ ] **Environment variables** documented
- [ ] **Role management** instructions
- [ ] **Troubleshooting guide** for common issues
- [ ] **Architecture diagram** (Clerk ↔ Next.js ↔ Convex)

### Deployment
- [ ] **Production Clerk app created** (separate from dev)
- [ ] **Webhook configured** for production
- [ ] **Environment variables** set in Vercel/hosting
- [ ] **HTTPS enforced** in production

---

## Time Estimates

### Basic Package (8-10 hours)
- Clerk setup: 2 hours
- Next.js integration: 2 hours
- Convex schema + auth helpers: 2 hours
- Protected routes: 1 hour
- Testing + docs: 2-3 hours

### Standard Package (16-20 hours)
- Basic package work: 8-10 hours
- Webhook integration: 4 hours
- RBAC implementation: 3-4 hours
- Testing + docs: 3-4 hours

### Premium Package (28-35 hours)
- Standard package work: 16-20 hours
- Organizations setup: 6-8 hours
- Multi-tenancy + data isolation: 4-6 hours
- Advanced testing + docs: 2 hours

---

**Version History:**
- v1.0 (2025-10-26): Initial framework
