# 🎯 Next.js Rendering Methods - Visual Decision Guide

## Quick Decision Tree

```
┌─────────────────────────────────────────┐
│  Chọn Rendering Method Phù Hợp          │
└──────────────┬──────────────────────────┘
               │
        ┌──────┴──────┐
        │             │
   Dữ liệu     Dữ liệu
   tĩnh?       động?
    YES         NO
    │            │
    │       ┌────┴─────┐
    │       │          │
    │    Real-    Update
    │    time?    định
    │    YES      kỳ?
    │    │        YES
    │    │        │
  [SSG]  │     [ISR]
  [ISR] [SSR]
        │
        │
   [CSR] (Dashboard,
         interactive)
```

## Method Comparison Matrix

### Performance 🚀

```
CSR:  ▓░░░░░░░░░░ 20%   (depends on device)
SSR:  ▓▓▓▓▓░░░░░░ 50%   (depends on server)
SSG:  ▓▓▓▓▓▓▓▓▓▓░ 95%   (cached)
ISR:  ▓▓▓▓▓▓▓▓▓░░ 90%   (cached, revalidated)
```

### SEO Score 📊

```
CSR:  ░░░░░░░░░░ 0/10   (no SEO)
SSR:  ▓▓▓▓▓▓▓▓░░ 8/10   (good for dynamic)
SSG:  ▓▓▓▓▓▓▓▓▓▓ 10/10  (best for static)
ISR:  ▓▓▓▓▓▓▓▓▓░ 9/10   (good for semi-dynamic)
```

### Scalability 📈

```
CSR:  ▓▓▓▓▓▓▓▓▓░ 9/10   (offloads to client)
SSR:  ▓▓▓▓░░░░░░ 4/10   (server heavy)
SSG:  ▓▓▓▓▓▓▓▓▓▓ 10/10  (CDN cached)
ISR:  ▓▓▓▓▓▓▓▓░░ 9/10   (mostly cached)
```

### Cost 💰

```
CSR:  ▓░░░░░░░░░ 1/10   (free client resources)
SSR:  ▓▓▓▓▓░░░░░ 5/10   (server per-request)
SSG:  ▓░░░░░░░░░ 1/10   (one-time build)
ISR:  ▓▓░░░░░░░░ 2/10   (minimal background)
```

## Real-World Examples

### Social Media App → **SSR**

```
User: @alice
Post: "Just deployed my Next.js app!" (2 seconds ago)

Why SSR?
✓ Real-time updates
✓ Personalized content
✓ Engagement metrics change constantly
✓ User-specific data
```

### Blog → **SSG** or **ISR**

```
Title: "Top 10 Next.js Tips"
Published: 2 months ago
Views: 10,500

Why SSG?
✓ Content doesn't change often
✓ All users see same content
✓ Perfect for search engines
✓ Super fast (CDN)

Or ISR if comments are enabled:
✓ Static HTML served from CDN
✓ Comments update every 60s
```

### E-Commerce Catalog → **ISR**

```
iPhone 15 Pro
Price: $999 (can change daily)
Stock: 50 units

Why ISR?
✓ Mostly static (prices, images)
✓ But needs periodic updates
✓ Fast for customers (cached)
✓ Handles price changes (60s revalidate)
```

### Dashboard → **CSR**

```
User Dashboard
Revenue: $10,500
Orders: 234
Last updated: Just now

Why CSR?
✓ Real-time updates needed
✓ User-specific data
✓ Heavy interactivity
✓ No SEO needed
```

### Landing Page → **SSG**

```
Company: Acme Corp
Tagline: "Innovating Tomorrow"
Features: Listed and static

Why SSG?
✓ Doesn't change often
✓ Perfect for marketing (SEO)
✓ Lightning fast
✓ Cheap to host
```

## How to Choose: Step-by-Step

```
┌────────────────────────────────────────┐
│ 1. Is SEO important?                   │
└─────────────────┬──────────────────────┘
                  │
          YES ────┴──── NO
          │              │
    ┌─────▼──────┐      │
    │ Static or   │      │
    │ dynamic     │      │
    │ content?    │      │
    └─────┬──────┘      │
    ┌─────┴─────┐       │
STATIC│      DYNAMIC    │
   │  │         │       │
[SSG] │     ┌───┴───┐   │
   │  │     │       │   │
   │  │  Real- Update │  │
   │  │  time? kỳ?    │  │
   │  │  │     │      │  │
   │  │  YES  YES     │  │
   │  │  │     │      │  │
   │  │ [SSR] [ISR]   │  │
   │  │              │  │
   │  └──────┬───────┘  │
   │         │          │
   │    (Choose above)   │
   │                     │
   └─────────┬───────────┘
          Interactive?
            YES │
             [CSR]
```

## Decision Matrix by Feature

| Feature          | CSR | SSR | SSG | ISR |
| ---------------- | --- | --- | --- | --- |
| **Blog**         | ❌  | ⚠️  | ✅  | ✅  |
| **E-commerce**   | ❌  | ✅  | ❌  | ✅  |
| **Dashboard**    | ✅  | ⚠️  | ❌  | ❌  |
| **Landing Page** | ❌  | ⚠️  | ✅  | ⚠️  |
| **SPA**          | ✅  | ❌  | ❌  | ❌  |
| **News Site**    | ❌  | ✅  | ❌  | ✅  |
| **API**          | ⚠️  | ✅  | ❌  | ❌  |
| **Docs**         | ❌  | ⚠️  | ✅  | ⚠️  |

Legend: ✅ = Ideal | ⚠️ = Can work | ❌ = Not ideal

## Optimization Tips by Method

### CSR Optimization

```typescript
// 1. Code splitting
const HeavyComponent = dynamic(() => import('./heavy'), {
  loading: () => <p>Loading...</p>
});

// 2. Image lazy loading
<img loading="lazy" src={url} />

// 3. Reduce bundle
import { difference } from 'lodash';  // BAD
import difference from 'lodash/difference';  // GOOD

// 4. Preload important data
<link rel="preload" href="/api/data" />
```

### SSR Optimization

```typescript
// 1. Cache at database level
const data = await db.query.cache(60);

// 2. Use streaming
import { Suspense } from 'react';
<Suspense fallback={<Skeleton />}>
  <DataComponent />
</Suspense>

// 3. Optimize queries
const posts = await db.posts.select(['id', 'title']); // Not *
```

### SSG Optimization

```typescript
// 1. Preload fonts
<link rel="preload" href="/font.woff2" as="font" />

// 2. Optimize images
<Image
  src="/photo.jpg"
  width={200}
  height={200}
  format="webp"
/>

// 3. Minify HTML
next.config.ts: { swcMinify: true }
```

### ISR Optimization

```typescript
// 1. Smart revalidation
export const revalidate = 3600; // 1 hour for expensive queries

// 2. On-demand revalidation
async function revalidatePost(slug: string) {
  revalidatePath(`/blog/${slug}`);
}

// 3. Incremental regeneration
generateStaticParams async ()  {
  // Load top 100, regenerate others on demand
}
```

## Performance Metrics Explained

### TTFB (Time to First Byte)

```
CSR:  200-800ms   (client JS parse)
SSR:  50-300ms    (server compute)
SSG:  <50ms       (CDN cache)
ISR:  <50ms       (CDN cache)
```

### FCP (First Contentful Paint)

```
CSR:  1-3s        (depends on JS)
SSR:  0.5-1.5s    (HTML ready)
SSG:  0.2-0.5s    (perfect)
ISR:  0.2-0.5s    (perfect)
```

### LCP (Largest Contentful Paint)

```
CSR:  2-5s        (depends on data)
SSR:  1-2s        (data with HTML)
SSG:  0.5-1s      (all in HTML)
ISR:  0.5-1s      (all in HTML)
```

## Common Pitfalls & Solutions

### ❌ Problem: SSG data is stale

```typescript
// WRONG - Static data never updates
export default async function Page() {
  const data = await fetch('/api/users');
  return <div>{data}</div>;
}

// RIGHT - Use ISR
export const revalidate = 60;
```

### ❌ Problem: SSR database overload

```typescript
// WRONG - Every request hits database
async function getData() {
  return await db.posts.findMany();
}

// RIGHT - Add caching layer
async function getData() {
  return await db.posts.cache(60).findMany();
}
```

### ❌ Problem: CSR no SEO

```typescript
// WRONG - JSON from API, no HTML
export default async function Page() {
  const json = await fetch('/api/posts').then(r => r.json());
  return <PostList data={json} />;
}

// RIGHT - Server component or SSG
export default async function Page() {
  const posts = await getPostsFromDB();
  return <PostList posts={posts} />;
}
```

---

**Remember:** There's no one-size-fits-all solution. Choose based on your specific requirements! 🚀
