import Link from "next/link";

const posts = [
  {
    id: 1,
    slug: "intro-to-nextjs",
    title: "Giới thiệu Next.js 14",
    excerpt: "Tìm hiểu những tính năng mới của Next.js 14",
    date: "2025-01-15",
    author: "Alice",
  },
  {
    id: 2,
    slug: "rendering-methods",
    title: "Render Methods trong Next.js",
    excerpt: "So sánh CSR, SSR, SSG, ISR",
    date: "2025-01-16",
    author: "Bob",
  },
  {
    id: 3,
    slug: "isr-guide",
    title: "ISR - Incremental Static Regeneration",
    excerpt: "Cách dùng ISR để cập nhật trang static",
    date: "2025-01-17",
    author: "Charlie",
  },
  {
    id: 4,
    slug: "api-routes",
    title: "Tạo API Routes trong Next.js",
    excerpt: "RESTful API trong app directory",
    date: "2025-01-18",
    author: "Diana",
  },
];

export default function BlogPage() {
  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Blog (Dynamic Routes)</h1>
        <p className="text-lg text-gray-600 mb-4">
          Danh sách bài viết với dynamic routing [slug]
        </p>

        <div className="bg-pink-50 p-4 rounded-lg border border-pink-300 mb-6">
          <p className="text-sm text-pink-800">
            <strong>📄 Dynamic Routes:</strong> app/blog/[slug]/page.tsx
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Một component cho nhiều routes</li>
              <li>• DRY - Don't Repeat Yourself</li>
              <li>• generateStaticParams cho SSG</li>
              <li>• Flexible routing</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">⚠️ Chú ý</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• Phải xử lý invalid routes</li>
              <li>• Cần caching strategy</li>
              <li>• Notfound() cho 404</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Blog Posts List */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition border-l-4 border-pink-500"
          >
            <h2 className="text-xl font-bold mb-2 text-pink-600">
              {post.title}
            </h2>
            <p className="text-gray-600 text-sm mb-3">{post.excerpt}</p>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Dynamic Routes Info */}
      <div className="bg-gray-100 p-6 rounded-lg mb-8">
        <h3 className="font-bold mb-4 text-lg">📁 Folder Structure</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`app/
├── blog/
│   ├── page.tsx           # /blog
│   └── [slug]/
│       └── page.tsx       # /blog/[slug]
│           # /blog/intro-to-nextjs
│           # /blog/rendering-methods
│           # /blog/isr-guide
│           # etc.`}
        </pre>
      </div>

      {/* Code Example */}
      <div className="bg-gray-100 p-6 rounded-lg">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/blog/[slug]/page.tsx

interface Props {
  params: {
    slug: string;
  };
}

async function getBlogPost(slug: string) {
  const res = await fetch(\`/api/blog/\${slug}\`);
  if (!res.ok) notFound(); // 404
  return res.json();
}

export async function generateStaticParams() {
  const posts = await fetch('/api/posts').then(r => r.json());
  
  return posts.map(post => ({
    slug: post.slug
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPost(params.slug);

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}`}
        </pre>
      </div>

      {/* Advanced Routes */}
      <div className="bg-blue-50 p-6 rounded-lg mt-8 border border-blue-200">
        <h3 className="font-bold text-blue-900 mb-4">
          🚀 Advanced Dynamic Routes
        </h3>

        <div className="space-y-3">
          <div className="bg-white p-3 rounded border-l-4 border-blue-500">
            <p className="font-mono text-sm text-blue-600">
              app/blog/[slug]/page.tsx
            </p>
            <p className="text-xs text-gray-600">
              Single dynamic segment: /blog/post-1
            </p>
          </div>

          <div className="bg-white p-3 rounded border-l-4 border-blue-500">
            <p className="font-mono text-sm text-blue-600">
              app/docs/[...slug]/page.tsx
            </p>
            <p className="text-xs text-gray-600">
              Catch-all: /docs/api/endpoints/users
            </p>
          </div>

          <div className="bg-white p-3 rounded border-l-4 border-blue-500">
            <p className="font-mono text-sm text-blue-600">
              app/[[...slug]]/page.tsx
            </p>
            <p className="text-xs text-gray-600">
              Optional catch-all: /docs hoặc /docs/api
            </p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 p-6 rounded-lg mt-8 border border-yellow-200">
        <h3 className="font-bold text-yellow-900 mb-2">
          💡 Combo: SSG + Dynamic Routes
        </h3>
        <p className="text-sm text-yellow-800 mb-3">
          Dùng generateStaticParams để pre-render tất cả blog posts:
        </p>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// Tất cả post được tạo ra tại build time (SSG)
export async function generateStaticParams() {
  const posts = await getBlogPosts();
  
  return posts.map(post => ({
    slug: post.slug
  }));
}

// Thêm ISR để auto-update khi có post mới
export const revalidate = 60; // Revalidate mỗi 60 giây`}
        </pre>
      </div>
    </div>
  );
}
