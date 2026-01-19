# 🚀 Next.js Comprehensive Learning Guide

Dự án này là một hướng dẫn toàn diện về Next.js, bao gồm CSR, SSR, SSG, ISR, API Routes, Dynamic Routes và nhiều tính năng khác.

## 📚 What's Inside

### 1. **Rendering Methods** (Các cách render trang web)

#### [CSR - Client-Side Rendering](/csr)

- **Nơi render:** Browser
- **Thời điểm:** Sau khi trang load
- **Ưu điểm:** Tương tác cao, offload server
- **Nhược điểm:** Không tốt cho SEO, JavaScript bắt buộc
- **Use case:** Dashboard, SPA, interactive apps

```typescript
'use client';
import { useEffect, useState } from 'react';

export default function CSRPage() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch('/api/data').then(r => r.json()).then(setData);
  }, []);
  return <div>{/* render data */}</div>;
}
```

#### [SSR - Server-Side Rendering](/ssr)

- **Nơi render:** Server (mỗi request)
- **Thời điểm:** Per request
- **Ưu điểm:** Tốt cho SEO, dữ liệu real-time
- **Nhược điểm:** Server overhead, TTFB cao
- **Use case:** E-commerce, social media, authenticated pages

```typescript
async function getData() {
  const res = await fetch('...', { next: { revalidate: 0 } });
  return res.json();
}

export default async function SSRPage() {
  const data = await getData();
  return <div>{/* render data */}</div>;
}
```

#### [SSG - Static Site Generation](/ssg)

- **Nơi render:** Build time
- **Thời điểm:** 1 lần tại build
- **Ưu điểm:** ⚡ Siêu nhanh, có thể cache CDN, rẻ
- **Nhược điểm:** Phải rebuild để update, không real-time
- **Use case:** Blog, docs, portfolio, landing pages

```typescript
async function getData() {
  const res = await fetch('...', { next: { revalidate: false } });
  return res.json();
}

export default async function SSGPage() {
  const data = await getData();
  return <div>{/* render data */}</div>;
}
```

#### [ISR - Incremental Static Regeneration](/isr)

- **Nơi render:** Build time + Background
- **Thời điểm:** Periodic updates
- **Ưu điểm:** ⚡ Nhanh như SSG, tự động update
- **Nhược điểm:** Cập nhật không instant
- **Use case:** Blog update định kỳ, news site, product catalog

```typescript
async function getData() {
  const res = await fetch('...', { next: { revalidate: 60 } });
  return res.json();
}

export const revalidate = 60; // Revalidate every 60 seconds

export default async function ISRPage() {
  const data = await getData();
  return <div>{/* render data */}</div>;
}
```

### 2. **API Routes** ([/api](/api-example))

Tạo API endpoints trong `app/api` folder.

```typescript
// app/api/users/route.ts
export async function GET(request: NextRequest) {
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newUser = { ...body, id: Date.now() };
  return NextResponse.json(newUser, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const { id } = await request.json();
  // delete user
  return NextResponse.json({ success: true });
}
```

**Features:**

- ✅ GET, POST, PUT, DELETE support
- ✅ TypeScript full support
- ✅ Middleware integration
- ✅ Cookie & header access
- ✅ Request validation
- ✅ Error handling

### 3. **Dynamic Routes** ([/blog](/blog))

Flexible routing với parameters động.

```typescript
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost(params.slug);
  return <article>{/* post content */}</article>;
}
```

**Patterns:**

- `[slug]` - Single dynamic segment: `/blog/post-1`
- `[...slug]` - Catch-all: `/docs/api/endpoints`
- `[[...slug]]` - Optional catch-all: `/` hoặc `/docs`

### 4. **Middleware** (`app/middleware.ts`)

Run code trước route handlers.

```typescript
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // Logging
  console.log(`${request.method} ${request.nextUrl.pathname}`);

  // Authentication check
  const token = request.cookies.get("auth-token");
  if (!token && request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Add headers
  const response = NextResponse.next();
  response.headers.set("X-Custom-Header", "value");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|favicon.ico).*)", "/"],
};
```

**Use cases:**

- ✅ Request logging
- ✅ Authentication checks
- ✅ Redirects
- ✅ Security headers
- ✅ Rate limiting

### 5. **Advanced Features** ([/features](/features))

#### Image Optimization

```typescript
import Image from 'next/image';

export default function OptimizedImage() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero"
      width={1200}
      height={600}
      priority // Optimize LCP
    />
  );
}
```

#### Font Optimization

```typescript
import { Inter, Roboto } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({ weight: ["400", "700"] });
```

#### Metadata & SEO

```typescript
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Page",
  description: "Page description",
  openGraph: {
    type: "website",
    url: "https://example.com",
    images: [{ url: "/og.jpg" }],
  },
};
```

#### Environment Variables

```typescript
// .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api  // Browser access
DATABASE_URL=postgresql://...                   // Server only
API_SECRET=secret-key                           // Server only

// Client Component
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Server Component
const dbUrl = process.env.DATABASE_URL;
```

### 6. **Error Handling**

#### error.tsx - Error Boundary

```typescript
'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <p>Something went wrong: {error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

#### not-found.tsx - 404 Page

```typescript
export default function NotFound() {
  return (
    <div>
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find what you're looking for.</p>
    </div>
  );
}
```

## 📊 Rendering Methods Comparison

| Aspect          | CSR         | SSR         | SSG           | ISR                |
| --------------- | ----------- | ----------- | ------------- | ------------------ |
| **Render Time** | Browser     | Per request | Build time    | Build + Background |
| **SEO**         | ❌ Bad      | ✅ Good     | ✅ Best       | ✅ Good            |
| **Speed**       | 🟡 Variable | 🟡 Medium   | ⚡ Ultra fast | ⚡ Very fast       |
| **Freshness**   | Real-time   | Real-time   | After rebuild | Per revalidate     |
| **Scalability** | ✅ High     | 🟡 Medium   | ✅ Very high  | ✅ Very high       |
| **Use Case**    | Dashboard   | E-commerce  | Blog          | News site          |

## 🎯 Quick Start

1. **Clone repository**

   ```bash
   git clone <repo>
   cd my-next-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or yarn install
   ```

3. **Run development server**

   ```bash
   npm run dev
   # or yarn dev
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
app/
├── page.tsx                 # Home page (/)
├── layout.tsx              # Root layout
├── globals.css             # Global styles
├── error.tsx               # Error boundary
├── not-found.tsx           # 404 page
├── middleware.ts           # Global middleware
│
├── csr/
│   └── page.tsx           # Client-side rendering example
│
├── ssr/
│   └── page.tsx           # Server-side rendering example
│
├── ssg/
│   └── page.tsx           # Static site generation example
│
├── isr/
│   └── page.tsx           # Incremental static regeneration
│
├── blog/
│   ├── page.tsx           # Blog list (SSG)
│   └── [slug]/
│       └── page.tsx       # Blog post detail (Dynamic)
│
├── api/
│   ├── users/
│   │   └── route.ts       # GET /api/users, POST /api/users
│   └── health/
│       └── route.ts       # GET /api/health
│
├── features/
│   └── page.tsx           # Advanced features examples
│
├── glossary/
│   └── page.tsx           # Terminology & definitions
│
└── components/
    └── Header.tsx         # Reusable header component

public/                      # Static files
.env.example                 # Example environment variables
package.json
tsconfig.json
next.config.ts
```

## 🔧 Configuration Files

### next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization
  images: {
    remotePatterns: [{ protocol: "https", hostname: "example.com" }],
  },
};

export default nextConfig;
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "strict": true,
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 📚 Learning Resources

- [Next.js Official Documentation](https://nextjs.org/docs)
- [Vercel Blog](https://vercel.com/blog)
- [Web.dev Performance Guide](https://web.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)

## ✅ Best Practices

### Performance

- ✅ Use React Server Components by default
- ✅ Optimize images with next/image
- ✅ Pre-load fonts with next/font
- ✅ Use ISR for frequently updated content
- ✅ Implement Suspense boundaries
- ✅ Code split with dynamic imports

### SEO

- ✅ Use Server Components for content
- ✅ Add metadata for all pages
- ✅ Use structured data (JSON-LD)
- ✅ Optimize Core Web Vitals
- ✅ Use semantic HTML
- ✅ Generate sitemaps

### Security

- ✅ Validate all inputs
- ✅ Use environment variables for secrets
- ✅ Implement CORS properly
- ✅ Add security headers (helmet)
- ✅ Sanitize user input
- ✅ Use HTTPS in production

### Code Quality

- ✅ Use TypeScript for type safety
- ✅ Follow ESLint rules
- ✅ Test components and API routes
- ✅ Document API endpoints
- ✅ Keep components small and focused
- ✅ Use proper error handling

## 🚀 Deployment

### Vercel (Recommended)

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

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for learning!

## 📞 Contact & Support

- **GitHub Issues**: Report bugs and request features
- **Discussions**: Ask questions and share ideas
- **Email**: support@example.com

---

**Happy Learning! 🎉**

Mục tiêu của dự án này là giúp bạn hiểu sâu sắc về các rendering methods trong Next.js và áp dụng chúng hiệu quả trong các dự án thực tế.
