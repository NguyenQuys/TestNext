# 📋 Next.js Quick Reference Card

## Rendering Methods at a Glance

### CSR (Client-Side Rendering)

```typescript
'use client';
import { useEffect, useState } from 'react';

export default function Page() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);

  return <div>{data?.content}</div>;
}
```

**Best for:** Dashboards, SPAs, interactive apps  
**SEO:** ❌ Poor | **Speed:** 🟡 Variable | **Real-time:** ✅ Yes

---

### SSR (Server-Side Rendering)

```typescript
export default async function Page() {
  const data = await fetch('...', {
    next: { revalidate: 0 } // No caching
  });
  const json = await data.json();

  return <div>{json.content}</div>;
}
```

**Best for:** E-commerce, social media, authenticated  
**SEO:** ✅ Good | **Speed:** 🟡 Medium | **Real-time:** ✅ Yes

---

### SSG (Static Site Generation)

```typescript
export default async function Page() {
  const data = await fetch('...', {
    next: { revalidate: false } // Never revalidate
  });
  const json = await data.json();

  return <div>{json.content}</div>;
}

export const revalidate = false;
```

**Best for:** Blog, docs, portfolio, landing pages  
**SEO:** ✅ Best | **Speed:** ⚡ Ultra fast | **Real-time:** ❌ No

---

### ISR (Incremental Static Regeneration)

```typescript
export default async function Page() {
  const data = await fetch('...', {
    next: { revalidate: 60 } // Revalidate every 60s
  });
  const json = await data.json();

  return <div>{json.content}</div>;
}

export const revalidate = 60;
```

**Best for:** News, blogs, product catalog  
**SEO:** ✅ Good | **Speed:** ⚡ Fast (cached) | **Real-time:** ⏱️ Periodic

---

## Dynamic Routes

### Basic Dynamic Route

```typescript
// app/products/[id]/page.tsx
export default function Page({ params }: { params: { id: string } }) {
  return <h1>Product: {params.id}</h1>;
}
```

### Pre-render Dynamic Routes (SSG)

```typescript
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}
```

### Multiple Segments

```typescript
// app/blog/[year]/[month]/[slug]/page.tsx
// /blog/2025/01/my-post
```

### Catch-all Routes

```typescript
// app/docs/[...slug]/page.tsx
// /docs, /docs/api, /docs/api/endpoints
```

---

## API Routes

### Basic GET

```typescript
// app/api/posts/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const posts = await getPosts();
  return NextResponse.json(posts);
}
```

### POST with Validation

```typescript
export async function POST(request: Request) {
  const body = await request.json();

  // Validate
  if (!body.title) {
    return NextResponse.json({ error: "Title required" }, { status: 400 });
  }

  const post = await db.posts.create(body);
  return NextResponse.json(post, { status: 201 });
}
```

### Dynamic API Routes

```typescript
// app/api/posts/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  const post = await db.posts.findById(params.id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}
```

---

## Metadata & SEO

### Static Metadata

```typescript
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Page',
  description: 'Page description',
  keywords: ['next', 'react', 'javascript'],
  openGraph: {
    type: 'website',
    url: 'https://example.com',
    title: 'My Page',
    description: 'Page description',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@yourname',
  },
};

export default function Page() {
  return <h1>My Page</h1>;
}
```

### Dynamic Metadata

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = await getPost(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [{ url: post.image }],
    },
  };
}
```

---

## Special Files

### Error Handling

```typescript
// app/error.tsx
'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <p>Error: {error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

### 404 Page

```typescript
// app/not-found.tsx
export default function NotFound() {
  return <h1>404 - Page not found</h1>;
}

// Usage in page
import { notFound } from 'next/navigation';

if (!found) notFound();
```

### Middleware

```typescript
// middleware.ts
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // Modify request
  const response = NextResponse.next();

  // Add headers
  response.headers.set("X-Custom-Header", "value");

  // Check auth
  const token = request.cookies.get("token");
  if (!token && request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|favicon.ico).*)", "/"],
};
```

---

## Environment Variables

### .env.local

```
# Client-accessible (public)
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=MyApp

# Server-only (secret)
DATABASE_URL=postgresql://user:pass@localhost:5432/db
API_SECRET_KEY=secret123
JWT_SECRET=jwt-secret
```

### Using in Code

```typescript
// Client Component
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Server Component
const dbUrl = process.env.DATABASE_URL;
const secret = process.env.API_SECRET_KEY;
```

---

## Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority={true}        // Load immediately (above fold)
  quality={90}           // 1-100
/>
```

### Font Optimization

```typescript
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({
  weight: ["700"],
  subsets: ["latin"],
});
```

### Script Loading

```typescript
import Script from 'next/script';

<Script
  src="https://cdn.example.com/script.js"
  strategy="afterInteractive"  // lazyOnload, beforeInteractive, afterInteractive
/>
```

### Dynamic Imports

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./heavy'), {
  loading: () => <p>Loading...</p>,
  ssr: false  // Don't render on server
});
```

---

## Testing Patterns

### API Route Testing

```typescript
// Using fetch in test
const res = await fetch("http://localhost:3000/api/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Test" }),
});
const data = await res.json();
expect(data.id).toBeDefined();
```

### Component Testing

```typescript
import { render, screen } from '@testing-library/react';
import Page from '@/app/page';

test('renders page', () => {
  render(<Page />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
```

---

## Deployment

### Vercel

```bash
vercel deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Self-hosted

```bash
npm run build
npm start
```

---

## Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run lint             # Run ESLint

# Production
npm run build            # Build for production
npm start                # Start production server

# Utilities
npm run type-check       # Check TypeScript
npm run format           # Format code (if prettier configured)
```

---

## Decision Matrix

| Need                | Choose             |
| ------------------- | ------------------ |
| Real-time updates   | **SSR** or **CSR** |
| Best SEO            | **SSG** or **ISR** |
| Always fresh data   | **SSR**            |
| Maximum speed       | **SSG** or **ISR** |
| Low server cost     | **SSG**            |
| Dashboard/Analytics | **CSR**            |
| Blog/News           | **ISR**            |
| E-commerce          | **SSR** or **ISR** |
| Landing page        | **SSG**            |

---

## Common Mistakes

### ❌ DON'T

```typescript
// Fetch in client component from JSON, no HTML
'use client';
const [data, setData] = useState(null);
useEffect(() => fetch('/api/data').then(...), []);
// Problem: No SEO, slow initial load
```

### ✅ DO

```typescript
// Fetch in server component, get HTML
export default async function Page() {
  const data = await fetch('/api/data');
  return <div>{data}</div>;
}
// Benefit: SEO-friendly, fast, no loading state
```

---

**Last Updated:** January 2025  
**Framework:** Next.js 16
