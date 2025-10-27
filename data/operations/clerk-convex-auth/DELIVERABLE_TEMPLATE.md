# Clerk + Convex Authentication Implementation

**Client:** [CLIENT_NAME]
**Application:** [APP_NAME]
**Completed:** [DATE]
**Developer:** Matthew Kerns
**Package:** [Basic/Standard/Premium]

---

## Cover Page

```
┌────────────────────────────────────────────────┐
│                                                │
│    CLERK + CONVEX AUTHENTICATION DELIVERY     │
│                                                │
│              [CLIENT_NAME]                     │
│              [APP_NAME]                        │
│                                                │
│        ✅ Authentication System Ready          │
│        ✅ User Management Configured           │
│        ✅ Protected Routes Implemented         │
│                                                │
│        Delivered: [DATE]                       │
│        Matthew Kerns                           │
│                                                │
└────────────────────────────────────────────────┘
```

---

## Table of Contents

1. Executive Summary
2. What's Been Delivered
3. Setup & Installation
4. Architecture Overview
5. Code Implementation
6. Configuration Files
7. Testing Guide
8. User Guide (For Your Team)
9. Security Checklist
10. Deployment Guide
11. Troubleshooting
12. Support & Next Steps

---

## 1. Executive Summary

**What Was Built:**
Your application now has a complete authentication system integrating Clerk (frontend auth) with Convex (backend database). Users can sign up, log in, and access protected features securely.

**Key Features Delivered:**
- ✅ **User Authentication:** Sign up, login, logout with Clerk
- ✅ **Protected Routes:** [List specific routes protected]
- ✅ **User Sessions:** Automatic JWT token management
- ✅ **Database Integration:** User data synced to Convex
- ✅ **Webhooks:** Real-time user sync on signup/update/delete
- ✅ **[RBAC/Multi-Tenancy if Premium]:** Role-based access control
- ✅ **Error Handling:** Graceful auth failures with user feedback

**Package Delivered:** [Basic/Standard/Premium]

**Timeline:**
- Started: [DATE]
- Completed: [DATE]
- Duration: [X] days

---

## 2. What's Been Delivered

### Files Created/Modified

```
your-app/
├── app/
│   ├── sign-in/[[...sign-in]]/
│   │   └── page.tsx                 # ✅ Clerk sign-in page
│   ├── sign-up/[[...sign-up]]/
│   │   └── page.tsx                 # ✅ Clerk sign-up page
│   ├── dashboard/
│   │   └── page.tsx                 # ✅ Protected dashboard (example)
│   ├── layout.tsx                   # ✅ Updated with ClerkProvider
│   └── middleware.ts                # ✅ Protected routes configuration
├── convex/
│   ├── schema.ts                    # ✅ User schema definition
│   ├── users.ts                     # ✅ User queries/mutations
│   ├── auth.ts                      # ✅ Auth helper functions
│   ├── [ADDITIONAL_FILES]           # ✅ [If Standard/Premium]
│   └── http.ts                      # ✅ Webhook handler
├── lib/
│   └── auth-helpers.ts              # ✅ Shared auth utilities
├── .env.local                       # ✅ Environment variables template
├── next.config.js                   # ✅ Updated for Clerk
└── package.json                     # ✅ Updated dependencies
```

### Environment Variables Required

**Already Configured (Do Not Share):**
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_WEBHOOK_SECRET`
- `NEXT_PUBLIC_CONVEX_URL`
- `CONVEX_DEPLOY_KEY`

**You'll Find These In:** `.env.local` (already created)

---

## 3. Setup & Installation

### Prerequisites

✅ **Already Installed:**
- Node.js 18+ (verified)
- npm or yarn (verified)
- Git (verified)

### Step 1: Install Dependencies

```bash
# All dependencies already installed
npm install

# If you need to reinstall:
npm install @clerk/nextjs convex
```

### Step 2: Verify Environment Variables

```bash
# Check .env.local exists
cat .env.local

# Should contain:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_CONVEX_URL=https://...
CONVEX_DEPLOY_KEY=...
```

**🔒 Security Note:** These keys are LIVE. Do not commit `.env.local` to Git.

### Step 3: Run Development Server

```bash
# Terminal 1: Start Convex backend
npx convex dev

# Terminal 2: Start Next.js frontend
npm run dev

# Open http://localhost:3000
```

### Step 4: Test Authentication

1. Visit `http://localhost:3000/sign-up`
2. Create test account
3. Verify redirect to dashboard
4. Check Convex dashboard for new user record
5. Log out and log back in

---

## 4. Architecture Overview

### How It Works

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Browser   │─────▶│    Clerk    │─────▶│   Convex    │
│  (Next.js)  │      │   (Auth)    │      │ (Database)  │
└─────────────┘      └─────────────┘      └─────────────┘
       │                    │                     │
       │ 1. User signs up   │                     │
       │────────────────────▶                     │
       │                    │ 2. Webhook fired    │
       │                    │─────────────────────▶
       │                    │                     │
       │                    │                     │ 3. User created
       │                    │                     │    in Convex
       │                    │                     │
       │ 4. JWT token       │                     │
       │◀────────────────────                     │
       │                    │                     │
       │ 5. Authenticated   │                     │
       │    requests        │                     │
       │─────────────────────────────────────────▶
       │                    │                     │
```

### Authentication Flow

1. **User Signs Up/In:**
   - Clerk handles UI, validation, password security
   - User redirected to app after success

2. **Webhook Sync:**
   - Clerk sends webhook to `/api/clerk-webhook`
   - Convex creates/updates user record
   - User data now available in database

3. **Authenticated Requests:**
   - Every Convex query/mutation automatically receives user identity
   - Protected functions check auth before executing
   - Middleware blocks unauthenticated access to protected routes

### Security Layers

1. **Frontend (Next.js):** Middleware blocks unauthenticated routes
2. **Backend (Convex):** `requireAuth()` function validates JWT
3. **Webhook:** SVIX signature verification prevents spoofing
4. **Database:** User isolation via `ctx.auth.getUserIdentity()`

---

## 5. Code Implementation

### 5.1 Clerk Provider (app/layout.tsx)

```typescript
import { ClerkProvider } from '@clerk/nextjs';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

**What This Does:**
- Wraps your entire app with Clerk context
- Makes `useUser()`, `useAuth()` hooks available everywhere
- Manages JWT tokens automatically

---

### 5.2 Sign Up Page (app/sign-up/[[...sign-up]]/page.tsx)

```typescript
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignUp 
        routing="path"
        path="/sign-up"
        redirectUrl="/dashboard"
        afterSignUpUrl="/dashboard"
      />
    </div>
  );
}
```

**What This Does:**
- Renders Clerk's pre-built sign-up UI
- Redirects to `/dashboard` after successful signup
- Automatically validates email, password strength

---

### 5.3 Sign In Page (app/sign-in/[[...sign-in]]/page.tsx)

```typescript
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignIn 
        routing="path"
        path="/sign-in"
        redirectUrl="/dashboard"
        afterSignInUrl="/dashboard"
      />
    </div>
  );
}
```

---

### 5.4 Middleware (Protected Routes)

**File:** `app/middleware.ts`

```typescript
import { authMiddleware } from "@clerk/nextjs/server";

export default authMiddleware({
  publicRoutes: ["/", "/sign-in(.*)", "/sign-up(.*)"],
  ignoredRoutes: ["/api/clerk-webhook"],
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
```

**What This Does:**
- **Public Routes:** Anyone can access `/`, sign-in, sign-up
- **Protected Routes:** Everything else requires authentication
- **Ignored Routes:** Webhook endpoint bypassed (has own security)

**To Add More Public Routes:**
```typescript
publicRoutes: ["/", "/sign-in(.*)", "/sign-up(.*)", "/about", "/pricing"],
```

---

### 5.5 Protected Dashboard (Example)

**File:** `app/dashboard/page.tsx`

```typescript
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div>
      <h1>Protected Dashboard</h1>
      <p>User ID: {userId}</p>
      {/* Your protected content here */}
    </div>
  );
}
```

**Client Component Version:**
```typescript
'use client';
import { useUser } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <h1>Welcome, {user.firstName}!</h1>
      <p>Email: {user.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
}
```

---

### 5.6 Convex User Schema

**File:** `convex/schema.ts`

```typescript
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),           // Clerk user ID (unique)
    email: v.string(),             // Primary email
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),         // Timestamp
    updatedAt: v.number(),         // Timestamp
    [ADDITIONAL_FIELDS]            // [If Standard/Premium]
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_email", ["email"]),
});
```

**Indexes:**
- `by_clerk_id`: Fast lookup by Clerk user ID
- `by_email`: Search users by email

---

### 5.7 Convex Auth Helpers

**File:** `convex/auth.ts`

```typescript
import { QueryCtx, MutationCtx } from "./_generated/server";

/**
 * Require authentication for a Convex function.
 * Throws error if user not authenticated.
 */
export async function requireAuth(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Unauthorized: You must be logged in");
  }
  return identity;
}

/**
 * Get optional auth (doesn't throw if not authenticated).
 */
export async function getAuth(ctx: QueryCtx | MutationCtx) {
  return await ctx.auth.getUserIdentity();
}

/**
 * Get current user from database by Clerk ID.
 */
export async function getCurrentUser(ctx: QueryCtx | MutationCtx) {
  const identity = await requireAuth(ctx);
  const user = await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
    .unique();
  
  if (!user) {
    throw new Error("User not found in database");
  }
  
  return user;
}
```

**Usage in Your Functions:**
```typescript
import { mutation, query } from "./_generated/server";
import { requireAuth, getCurrentUser } from "./auth";

export const getMyProfile = query({
  handler: async (ctx) => {
    await requireAuth(ctx); // Ensures user is logged in
    return await getCurrentUser(ctx);
  },
});

export const updateProfile = mutation({
  args: { firstName: v.string(), lastName: v.string() },
  handler: async (ctx, args) => {
    const user = await getCurrentUser(ctx);
    await ctx.db.patch(user._id, {
      firstName: args.firstName,
      lastName: args.lastName,
      updatedAt: Date.now(),
    });
  },
});
```

---

### 5.8 Webhook Handler (User Sync)

**File:** `convex/http.ts`

```typescript
import { httpRouter } from "convex/server";
import { Webhook } from "svix";
import { WebhookEvent } from "@clerk/nextjs/server";
import { internal } from "./_generated/api";
import { httpAction } from "./_generated/server";

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET!;

const handleClerkWebhook = httpAction(async (ctx, request) => {
  // Verify webhook signature
  const svix_id = request.headers.get("svix-id");
  const svix_timestamp = request.headers.get("svix-timestamp");
  const svix_signature = request.headers.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Missing svix headers", { status: 400 });
  }

  const payload = await request.text();
  const webhook = new Webhook(webhookSecret);

  let event: WebhookEvent;
  try {
    event = webhook.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (error) {
    console.error("Webhook verification failed:", error);
    return new Response("Invalid signature", { status: 400 });
  }

  // Handle different event types
  switch (event.type) {
    case "user.created":
      await ctx.runMutation(internal.users.createUser, {
        clerkId: event.data.id,
        email: event.data.email_addresses[0]?.email_address || "",
        firstName: event.data.first_name || undefined,
        lastName: event.data.last_name || undefined,
        imageUrl: event.data.image_url || undefined,
      });
      break;

    case "user.updated":
      await ctx.runMutation(internal.users.updateUser, {
        clerkId: event.data.id,
        email: event.data.email_addresses[0]?.email_address || "",
        firstName: event.data.first_name || undefined,
        lastName: event.data.last_name || undefined,
        imageUrl: event.data.image_url || undefined,
      });
      break;

    case "user.deleted":
      if (event.data.id) {
        await ctx.runMutation(internal.users.deleteUser, {
          clerkId: event.data.id,
        });
      }
      break;
  }

  return new Response("OK", { status: 200 });
});

const http = httpRouter();
http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: handleClerkWebhook,
});

export default http;
```

**What This Does:**
1. Receives webhook from Clerk when user created/updated/deleted
2. Verifies signature using SVIX (prevents spoofing)
3. Calls internal mutations to sync user data to Convex
4. Returns 200 OK to Clerk

---

### 5.9 User Mutations (Internal)

**File:** `convex/users.ts`

```typescript
import { v } from "convex/values";
import { internalMutation } from "./_generated/server";

export const createUser = internalMutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (existing) {
      console.log(`User ${args.clerkId} already exists, skipping`);
      return existing._id;
    }

    // Create new user
    const userId = await ctx.db.insert("users", {
      ...args,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    console.log(`Created user ${args.clerkId} with ID ${userId}`);
    return userId;
  },
});

export const updateUser = internalMutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      console.error(`User ${args.clerkId} not found for update`);
      return null;
    }

    await ctx.db.patch(user._id, {
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
      imageUrl: args.imageUrl,
      updatedAt: Date.now(),
    });

    console.log(`Updated user ${args.clerkId}`);
    return user._id;
  },
});

export const deleteUser = internalMutation({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      console.error(`User ${args.clerkId} not found for deletion`);
      return null;
    }

    await ctx.db.delete(user._id);
    console.log(`Deleted user ${args.clerkId}`);
    return user._id;
  },
});
```

**Why Internal Mutations?**
- Only callable from HTTP actions (webhooks)
- Cannot be called directly from client
- Prevents unauthorized user creation/deletion

---

[PREMIUM PACKAGE ONLY]

### 5.10 Role-Based Access Control (RBAC)

**File:** `convex/roles.ts`

```typescript
import { v } from "convex/values";
import { getCurrentUser } from "./auth";
import { QueryCtx, MutationCtx } from "./_generated/server";

// Role definitions
export type UserRole = "admin" | "member" | "viewer";

// Permission checks
export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const user = await getCurrentUser(ctx);
  if (user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }
  return user;
}

export async function requireMemberOrAbove(ctx: QueryCtx | MutationCtx) {
  const user = await getCurrentUser(ctx);
  if (user.role === "viewer") {
    throw new Error("Forbidden: Member access required");
  }
  return user;
}

// Usage example
export const deletePost = mutation({
  args: { postId: v.id("posts") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx); // Only admins can delete
    await ctx.db.delete(args.postId);
  },
});
```

**Schema Update (convex/schema.ts):**
```typescript
users: defineTable({
  // ... existing fields ...
  role: v.union(v.literal("admin"), v.literal("member"), v.literal("viewer")),
}).index("by_role", ["role"]),
```

---

### 5.11 Multi-Tenancy (Organization Support)

**File:** `convex/organizations.ts`

```typescript
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getCurrentUser } from "./auth";

// Get current user's organization
export const getMyOrganization = query({
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    if (!user.organizationId) {
      return null;
    }
    return await ctx.db.get(user.organizationId);
  },
});

// Create organization-scoped query
export async function getOrgId(ctx: QueryCtx | MutationCtx) {
  const user = await getCurrentUser(ctx);
  if (!user.organizationId) {
    throw new Error("User not part of any organization");
  }
  return user.organizationId;
}

// Usage: Query only org's posts
export const getMyOrgPosts = query({
  handler: async (ctx) => {
    const orgId = await getOrgId(ctx);
    return await ctx.db
      .query("posts")
      .withIndex("by_organization", (q) => q.eq("organizationId", orgId))
      .collect();
  },
});
```

**Schema Update:**
```typescript
users: defineTable({
  // ... existing fields ...
  organizationId: v.optional(v.id("organizations")),
}),

organizations: defineTable({
  name: v.string(),
  createdAt: v.number(),
}),

posts: defineTable({
  // ... fields ...
  organizationId: v.id("organizations"),
}).index("by_organization", ["organizationId"]),
```

---

## 6. Configuration Files

### 6.1 Environment Variables (.env.local)

```env
# Clerk Keys (Frontend + Backend)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_[YOUR_KEY]
CLERK_SECRET_KEY=sk_test_[YOUR_KEY]

# Clerk Webhook Secret
CLERK_WEBHOOK_SECRET=whsec_[YOUR_SECRET]

# Convex
NEXT_PUBLIC_CONVEX_URL=https://[YOUR_DEPLOYMENT].convex.cloud
CONVEX_DEPLOY_KEY=[YOUR_DEPLOY_KEY]
```

**🔒 Security:**
- **NEVER commit** `.env.local` to Git
- Already added to `.gitignore`
- Rotate keys if accidentally exposed

---

### 6.2 Next.js Configuration (next.config.js)

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['img.clerk.com'], // Allow Clerk profile images
  },
  // ... other config
};

module.exports = nextConfig;
```

---

### 6.3 Package Dependencies (package.json)

```json
{
  "dependencies": {
    "@clerk/nextjs": "^5.0.0",
    "convex": "^1.16.0",
    "svix": "^1.15.0",
    "next": "14.1.0",
    "react": "^18.2.0"
  }
}
```

---

## 7. Testing Guide

### 7.1 Manual Testing Checklist

**Sign Up Flow:**
- [ ] Visit `/sign-up`
- [ ] Enter email, password
- [ ] Verify email (check inbox)
- [ ] Redirected to `/dashboard`
- [ ] User created in Convex (check dashboard)

**Sign In Flow:**
- [ ] Visit `/sign-in`
- [ ] Enter credentials
- [ ] Redirected to `/dashboard`
- [ ] User data displayed correctly

**Sign Out:**
- [ ] Click sign out button
- [ ] Redirected to homepage
- [ ] Cannot access `/dashboard` (redirected to sign-in)

**Webhook Sync:**
- [ ] Sign up new user
- [ ] Check Convex dashboard → Users table
- [ ] Verify user record created with correct data
- [ ] Update profile in Clerk dashboard
- [ ] Verify updates reflected in Convex

**Protected Routes:**
- [ ] Access `/dashboard` while logged out
- [ ] Should redirect to `/sign-in`
- [ ] Log in, then access `/dashboard`
- [ ] Should work correctly

---

### 7.2 Testing Webhooks Locally

**Problem:** Clerk can't reach `localhost` for webhooks during development.

**Solution:** Use ngrok or Clerk's testing mode.

**Option 1: Ngrok (Recommended)**
```bash
# Install ngrok
npm install -g ngrok

# Start your app
npm run dev

# In separate terminal, tunnel to localhost
ngrok http 3000

# Copy ngrok URL (e.g., https://abc123.ngrok.io)
# In Clerk dashboard → Webhooks:
# - Endpoint URL: https://abc123.ngrok.io/api/clerk-webhook
# - Events: user.created, user.updated, user.deleted
```

**Option 2: Deploy to Vercel**
```bash
vercel deploy

# Use deployment URL in Clerk webhook settings
# URL: https://your-app.vercel.app/api/clerk-webhook
```

---

### 7.3 Testing Auth in Convex Functions

**Test Query:**
```typescript
// convex/test.ts
export const whoAmI = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    return {
      isAuthenticated: !!identity,
      userId: identity?.subject,
      email: identity?.email,
    };
  },
});
```

**Run in Convex Dashboard:**
1. Open Convex dashboard
2. Go to Functions → `test:whoAmI`
3. Click "Run" while logged in
4. Should show your user info

---

## 8. User Guide (For Your Team)

### 8.1 How to Add a New Protected Page

1. **Create page file:**
```typescript
// app/my-new-page/page.tsx
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MyNewPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  
  return <div>Protected Content</div>;
}
```

2. **Update middleware (if needed):**
```typescript
// app/middleware.ts
publicRoutes: [
  "/", 
  "/sign-in(.*)", 
  "/sign-up(.*)",
  // Add any public routes here
],
```

---

### 8.2 How to Access User Data in Components

**Server Component:**
```typescript
import { auth, currentUser } from "@clerk/nextjs/server";

export default async function ProfilePage() {
  const user = await currentUser();
  return <div>Hello, {user?.firstName}!</div>;
}
```

**Client Component:**
```typescript
'use client';
import { useUser } from "@clerk/nextjs";

export default function ProfileCard() {
  const { user, isLoaded } = useUser();
  
  if (!isLoaded) return <div>Loading...</div>;
  
  return <div>Email: {user?.primaryEmailAddress?.emailAddress}</div>;
}
```

---

### 8.3 How to Query User-Specific Data from Convex

```typescript
// In your component
'use client';
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function MyPosts() {
  const posts = useQuery(api.posts.getMyPosts);
  
  return (
    <div>
      {posts?.map(post => <div key={post._id}>{post.title}</div>)}
    </div>
  );
}

// In convex/posts.ts
export const getMyPosts = query({
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    return await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .collect();
  },
});
```

---

### 8.4 How to Customize Sign-Up/Sign-In Pages

**Option 1: Use Clerk Components with Custom Styling**
```typescript
<SignUp 
  appearance={{
    elements: {
      formButtonPrimary: "bg-blue-500 hover:bg-blue-600",
      card: "shadow-xl",
    },
  }}
/>
```

**Option 2: Build Custom UI (Advanced)**
- Use Clerk's `useSignUp()`, `useSignIn()` hooks
- Full control over UI
- See: https://clerk.com/docs/custom-flows/overview

---

## 9. Security Checklist

**✅ Implemented:**
- [x] JWT-based authentication
- [x] Webhook signature verification (SVIX)
- [x] Environment variables for secrets
- [x] Protected route middleware
- [x] Server-side auth checks in Convex
- [x] Automatic session management
- [x] Password strength enforcement (Clerk handles)
- [x] Email verification (Clerk handles)

**⚠️ Your Responsibility:**
- [ ] Do NOT commit `.env.local` to Git
- [ ] Rotate keys if exposed
- [ ] Use HTTPS in production (Vercel does this automatically)
- [ ] Implement rate limiting for API routes (if needed)
- [ ] Add CORS configuration (if exposing APIs)
- [ ] Review Clerk security settings (MFA, password policies)

**Recommended Additional Steps:**
1. **Enable MFA:** Clerk Dashboard → User & Authentication → Multi-factor
2. **Password Policies:** Set minimum length, require special characters
3. **Email Verification:** Require verified emails before access (already on)
4. **Session Timeout:** Configure in Clerk settings (default 7 days)

---

## 10. Deployment Guide

### 10.1 Vercel Deployment (Recommended)

**Step 1: Push to GitHub**
```bash
git add .
git commit -m "Add Clerk + Convex authentication"
git push origin main
```

**Step 2: Deploy to Vercel**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, link to GitHub repo
```

**Step 3: Add Environment Variables**
1. Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add all variables from `.env.local`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLERK_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_CONVEX_URL`
   - `CONVEX_DEPLOY_KEY`

**Step 4: Update Clerk Webhook URL**
1. Clerk Dashboard → Webhooks
2. Update endpoint URL to Vercel domain:
   - `https://your-app.vercel.app/api/clerk-webhook`

**Step 5: Deploy Convex**
```bash
npx convex deploy
```

---

### 10.2 Production Checklist

**Before Launch:**
- [ ] All environment variables set in Vercel
- [ ] Webhook URL updated to production domain
- [ ] Test sign-up/sign-in on production URL
- [ ] Verify webhook fires (check Convex logs)
- [ ] Test protected routes redirect correctly
- [ ] Clerk production keys configured (not test keys)

**After Launch:**
- [ ] Monitor Clerk dashboard for auth errors
- [ ] Check Convex logs for webhook failures
- [ ] Test from different browsers/devices
- [ ] Enable Clerk analytics

---

## 11. Troubleshooting

### Issue: "Unauthorized" error in Convex functions

**Cause:** User not authenticated or JWT not passed correctly.

**Fix:**
1. Verify user is logged in (check `useUser()` hook)
2. Check middleware isn't blocking the route
3. Verify Convex function calls `requireAuth()`
4. Check Clerk publishable key is correct

---

### Issue: Webhook not firing (user not created in Convex)

**Cause:** Clerk can't reach webhook endpoint or signature verification failed.

**Fix:**
1. **Check webhook URL** in Clerk dashboard
2. **Test endpoint manually:**
   ```bash
   curl https://your-app.vercel.app/api/clerk-webhook
   ```
3. **Check Clerk webhook logs** (Dashboard → Webhooks → Logs)
4. **Verify webhook secret** matches `.env.local`
5. **Check Convex logs** for errors

---

### Issue: Redirect loop (keeps redirecting to sign-in)

**Cause:** Middleware misconfigured or auth state not persisting.

**Fix:**
1. Check `publicRoutes` in `middleware.ts` includes sign-in/sign-up
2. Verify `.env.local` has correct Clerk keys
3. Clear browser cookies/cache
4. Check for conflicting redirects in `app/layout.tsx`

---

### Issue: User created in Clerk but not in Convex

**Cause:** Webhook failed or user already exists.

**Fix:**
1. Check Convex logs for webhook errors
2. Manually trigger webhook:
   - Clerk Dashboard → Webhooks → Your endpoint → Send test event
3. Check for duplicate `clerkId` in Convex users table
4. Verify `CLERK_WEBHOOK_SECRET` is correct

---

### Issue: "Invalid signature" webhook error

**Cause:** Webhook secret mismatch.

**Fix:**
1. Copy webhook signing secret from Clerk dashboard
2. Update `CLERK_WEBHOOK_SECRET` in `.env.local`
3. Redeploy to Vercel (if in production)
4. Test webhook again

---

## 12. Support & Next Steps

### 12.1 Support Period

**Your [Basic/Standard/Premium] package includes:**
- **[3/7/14] days follow-up support**
- **Response time:** <[24/12/4] hours
- **Support channels:** [Email/Slack/Discord]

**What's Covered:**
- Bug fixes related to delivered code
- Clarifying questions about implementation
- Help with deployment issues
- Troubleshooting authentication problems

**Not Covered (Available as Paid Support):**
- New feature development
- UI/UX design changes
- Unrelated bug fixes
- Performance optimization

**Contact:** [support@example.com] or [Slack workspace]

---

### 12.2 Next Steps

**Immediate (Next 1-2 Days):**
1. **Test thoroughly** using checklist in Section 7
2. **Customize UI** to match your brand (sign-up/sign-in pages)
3. **Add protected routes** for your specific features
4. **Deploy to staging** environment

**Short-Term (Next Week):**
1. **Build user dashboard** with profile management
2. **Add user-specific queries** for your data models
3. **Configure Clerk settings** (MFA, password policies)
4. **Deploy to production**

**Long-Term (Next Month):**
1. **Implement RBAC** (if Premium package or upgrade)
2. **Add organization support** (multi-tenancy)
3. **Set up monitoring** (Clerk analytics, Sentry)
4. **Optimize performance** (caching, prefetching)

---

### 12.3 Optional Upgrades

**If you purchased Basic/Standard and need Premium features:**

**Available Upgrades:**
- **RBAC Implementation:** $[XX] (admin, member, viewer roles)
- **Multi-Tenancy:** $[XX] (organization support)
- **Custom Email Templates:** $[XX] (branded auth emails)
- **SSO Integration:** $[XX] (SAML, OAuth)

**Other Related Services:**
- **UI/UX Design:** Custom auth pages design
- **Performance Optimization:** Caching, code splitting
- **Extended Support:** Monthly retainer for ongoing help

**Discount:** 20% off for existing clients

---

## 13. Reference Links

**Documentation:**
- Clerk Docs: https://clerk.com/docs
- Convex Docs: https://docs.convex.dev
- Next.js Auth: https://nextjs.org/docs/authentication

**Dashboards:**
- Clerk Dashboard: https://dashboard.clerk.com
- Convex Dashboard: https://dashboard.convex.dev

**Source Code:**
- GitHub Repository: [YOUR_REPO_URL]
- Best Practices Guide: @matthewkerns/software-development-best-practices-guide

---

## Conclusion

Your authentication system is now fully integrated and production-ready. Users can sign up, log in, and access protected features securely.

**What You Have:**
- ✅ Complete Clerk + Convex integration
- ✅ Automatic user sync via webhooks
- ✅ Protected routes with middleware
- ✅ Secure JWT-based authentication
- ✅ Production-ready code with error handling
- ✅ [RBAC/Multi-tenancy if Premium]

**Next Steps:**
1. Test thoroughly (Section 7)
2. Customize UI (Section 8.4)
3. Deploy to production (Section 10)
4. Reach out with questions (support included for [X] days)

**Thank you for trusting me with your authentication implementation!**

---

**Delivered By:** Matthew Kerns
**Completed:** [DATE]
**Package:** [Basic/Standard/Premium]
**Support:** [X] days included

---

*This deliverable is confidential and intended solely for [CLIENT_NAME].*
