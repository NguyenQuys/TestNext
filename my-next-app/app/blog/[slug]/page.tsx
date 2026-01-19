import Link from "next/link";
import { notFound } from "next/navigation";

const posts = [
  {
    id: 1,
    slug: "intro-to-nextjs",
    title: "Giới thiệu Next.js 14",
    content: `
      Next.js 14 mang đến nhiều cải tiến đáng kể cho development experience.
      
      Các điểm nổi bật:
      1. App Router - routing mới với React Server Components
      2. Improved Performance - tối ưu tự động
      3. Better TypeScript support
      4. Streaming & Suspense improvements
      
      Next.js 14 là bước tiến lớn trong ecosystem React development.
    `,
    date: "2025-01-15",
    author: "Alice",
    readTime: "5 min",
  },
  {
    id: 2,
    slug: "rendering-methods",
    title: "Render Methods trong Next.js",
    content: `
      Next.js hỗ trợ nhiều cách render trang web khác nhau.
      
      CSR (Client-Side Rendering):
      - Render hoàn toàn trên browser
      - Phù hợp cho interactive apps
      - Không tốt cho SEO
      
      SSR (Server-Side Rendering):
      - Render trên server mỗi request
      - Tốt cho SEO
      - Dữ liệu luôn mới nhất
      
      SSG (Static Site Generation):
      - Tạo HTML tại build time
      - Siêu nhanh
      - Phù hợp cho blog, docs
      
      ISR (Incremental Static Regeneration):
      - Kết hợp SSG và SSR
      - Tự động update background
      - Best of both worlds
    `,
    date: "2025-01-16",
    author: "Bob",
    readTime: "8 min",
  },
  {
    id: 3,
    slug: "isr-guide",
    title: "ISR - Incremental Static Regeneration",
    content: `
      ISR cho phép cập nhật trang static mà không cần rebuild toàn bộ site.
      
      Cách hoạt động:
      1. Trang được pre-render tại build time
      2. User nhận cached version
      3. Sau revalidate time, background sẽ regenerate
      4. User mới nhận version update
      
      Use cases:
      - Blog với nội dung update định kỳ
      - E-commerce catalog
      - News website
      - Documentation
      
      Ưu điểm:
      - Nhanh như SSG (cached)
      - Cập nhật tự động
      - Rẻ hơn SSR
      - Tốt cho SEO
    `,
    date: "2025-01-17",
    author: "Charlie",
    readTime: "6 min",
  },
  {
    id: 4,
    slug: "api-routes",
    title: "Tạo API Routes trong Next.js",
    content: `
      Next.js cho phép tạo API endpoints trong app/api folder.
      
      Route Handlers:
      - GET, POST, PUT, DELETE support
      - TypeScript full support
      - Middleware integration
      - Cookie & header access
      
      Cấu trúc:
      app/api/users/route.ts -> /api/users
      app/api/users/[id]/route.ts -> /api/users/123
      
      Best practices:
      1. Validate input
      2. Return proper HTTP status
      3. Error handling
      4. Authentication
      5. Rate limiting
      6. Documentation
      
      Ví dụ:
      - CRUD operations
      - Data validation
      - Database queries
      - Third-party API calls
    `,
    date: "2025-01-18",
    author: "Diana",
    readTime: "7 min",
  },
];

interface Props {
  params: {
    slug: string;
  };
}

// Generate static routes (SSG)
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const revalidate = 60; // ISR: Revalidate every 60 seconds

export default function BlogPostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="py-8">
      <Link
        href="/blog"
        className="text-blue-600 hover:text-blue-800 mb-6 inline-block"
      >
        ← Back to Blog
      </Link>

      <article className="max-w-3xl">
        <h1 className="text-5xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8 pb-8 border-b border-gray-200">
          <span>📝 By {post.author}</span>
          <span>📅 {post.date}</span>
          <span>⏱️ {post.readTime} read</span>
        </div>

        <div className="prose prose-lg max-w-none">
          {post.content.split("\n").map((paragraph, i) => (
            <p
              key={i}
              className={`${
                paragraph.startsWith("#")
                  ? "text-2xl font-bold mt-6 mb-3"
                  : paragraph.startsWith("-")
                    ? "ml-6 text-gray-700"
                    : "text-gray-700 mb-4 leading-7"
              }`}
            >
              {paragraph.replace(/^#+\s?/, "")}
            </p>
          ))}
        </div>
      </article>

      {/* Related Posts */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {posts
            .filter((p) => p.slug !== post.slug)
            .slice(0, 2)
            .map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.slug}`}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-lg transition"
              >
                <h3 className="font-bold text-blue-600 mb-2">
                  {relatedPost.title}
                </h3>
                <p className="text-sm text-gray-600">{relatedPost.date}</p>
              </Link>
            ))}
        </div>
      </div>

      {/* Code Highlight */}
      <div className="bg-blue-50 p-6 rounded-lg mt-12 border border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">💡 This page uses:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>✅ Dynamic Routes - [slug] parameter</li>
          <li>✅ generateStaticParams() - SSG for all posts</li>
          <li>✅ revalidate = 60 - ISR for automatic updates</li>
          <li>✅ notFound() - 404 handling</li>
        </ul>
      </div>
    </div>
  );
}
