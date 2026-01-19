export default function GlossaryPage() {
  const glossary = [
    {
      term: "CSR (Client-Side Rendering)",
      definition:
        "Render trang web hoàn toàn trên browser bằng JavaScript. Dữ liệu fetch sau khi trang load.",
      example: "React SPA, dashboard interactive",
      seo: "Không tốt",
      performance: "Phụ thuộc device",
    },
    {
      term: "SSR (Server-Side Rendering)",
      definition:
        "Render trang trên server mỗi khi có request. HTML đầy đủ gửi đến browser.",
      example: "Blog, social media, real-time",
      seo: "Rất tốt",
      performance: "Trung bình",
    },
    {
      term: "SSG (Static Site Generation)",
      definition:
        "Tạo HTML tĩnh tại build time. Serve HTML này cho tất cả user.",
      example: "Blog tĩnh, docs, portfolio",
      seo: "Rất tốt",
      performance: "Siêu nhanh",
    },
    {
      term: "ISR (Incremental Static Regeneration)",
      definition:
        "Trang SSG được regenerate background theo thời gian nhất định.",
      example: "Blog update định kỳ, news site",
      seo: "Rất tốt",
      performance: "Siêu nhanh (cached)",
    },
    {
      term: "Server Component",
      definition:
        "React component chạy trên server. Có thể access database, secrets.",
      example: "Data fetching, protected routes",
      seo: "Tốt",
      performance: "Rất tốt",
    },
    {
      term: "Client Component",
      definition:
        "React component chạy trên browser. Có thể dùng hooks, event listeners.",
      example: "Interactive UI, forms, animations",
      seo: "Không tốt nếu toàn trang",
      performance: "Tùy JS bundle size",
    },
    {
      term: "Revalidate",
      definition:
        "Thời gian cache một trang SSG trước khi regenerate background.",
      example: "revalidate: 60 (60 giây), revalidate: false (không regenerate)",
      seo: "N/A",
      performance: "Tuỳ config",
    },
    {
      term: "Route Handler",
      definition:
        "API endpoint tương đương với Next.js 13+ App Router. Xử lý GET, POST, PUT, DELETE.",
      example: "/api/users, /api/posts/[id]",
      seo: "N/A",
      performance: "Tùy logic",
    },
    {
      term: "Dynamic Route",
      definition:
        "Route với parameter biến (slug, id). Dùng [param] trong folder name.",
      example: "/blog/[slug], /products/[id]",
      seo: "Tốt",
      performance: "Tùy data fetching",
    },
    {
      term: "generateStaticParams",
      definition: "Hàm để tạo dynamic routes tại build time (SSG).",
      example: "Pre-render /blog/post-1, /blog/post-2, etc.",
      seo: "Rất tốt",
      performance: "Siêu nhanh",
    },
    {
      term: "Middleware",
      definition:
        "Code chạy trước route handler. Dùng cho logging, authentication, redirects.",
      example: "Check auth, log requests, security headers",
      seo: "N/A",
      performance: "Overhead nhỏ",
    },
    {
      term: "notFound()",
      definition: "Function để return 404 page.",
      example: "if (!post) notFound();",
      seo: "Tốt",
      performance: "N/A",
    },
  ];

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold mb-4">Next.js Glossary</h1>
      <p className="text-lg text-gray-600 mb-8">
        Giải thích các thuật ngữ phổ biến trong Next.js
      </p>

      <div className="grid gap-4">
        {glossary.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500 hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-bold text-purple-600 mb-3">
              {item.term}
            </h2>
            <p className="text-gray-700 mb-4">{item.definition}</p>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-50 p-3 rounded">
                <p className="font-bold text-blue-900">Ví dụ:</p>
                <p className="text-blue-800">{item.example}</p>
              </div>
              <div className="bg-green-50 p-3 rounded">
                <p className="font-bold text-green-900">SEO:</p>
                <p className="text-green-800">{item.seo}</p>
              </div>
              <div className="bg-orange-50 p-3 rounded">
                <p className="font-bold text-orange-900">Performance:</p>
                <p className="text-orange-800">{item.performance}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Reference */}
      <div className="mt-12 bg-blue-50 p-8 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">🚀 Quick Reference Guide</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3">
              Khi nào dùng từng method?
            </h3>
            <ul className="text-sm space-y-3">
              <li className="border-l-4 border-red-500 pl-3">
                <strong className="text-red-600">CSR:</strong> Interactive apps,
                dashboards, real-time
              </li>
              <li className="border-l-4 border-blue-500 pl-3">
                <strong className="text-blue-600">SSR:</strong> E-commerce,
                social media, authenticated pages
              </li>
              <li className="border-l-4 border-green-500 pl-3">
                <strong className="text-green-600">SSG:</strong> Blog, docs,
                portfolio, landing pages
              </li>
              <li className="border-l-4 border-purple-500 pl-3">
                <strong className="text-purple-600">ISR:</strong> Blog update
                định kỳ, news, catalog
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">File structure tips</h3>
            <pre className="bg-gray-800 text-green-400 p-4 rounded text-xs overflow-x-auto">
              {`app/
├── page.tsx           # / (CSR/SSR/SSG)
├── layout.tsx         # Root layout
├── error.tsx          # Error boundary
├── not-found.tsx      # 404 page
├── middleware.ts      # Global middleware
├── (group)/           # Folder group
├── blog/
│   ├── page.tsx       # /blog (list)
│   └── [slug]/
│       └── page.tsx   # /blog/[slug] (dynamic)
├── api/
│   ├── users/
│   │   └── route.ts   # /api/users (GET/POST/etc)
│   └── users/[id]/
│       └── route.ts   # /api/users/[id]
└── components/        # Reusable components`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
