import { Suspense } from "react";

// Mock data that simulates changing over time
async function fetchDynamicData() {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const now = new Date();
  const hours = now.getHours();

  return {
    timestamp: now.toLocaleTimeString("vi-VN"),
    message: `Xin chào! Hiện tại là ${hours < 12 ? "sáng" : hours < 17 ? "chiều" : "tối"}`,
    articles: [
      {
        id: 1,
        title: "Giới thiệu Next.js 14",
        views: Math.floor(Math.random() * 1000),
        date: "2025-01-15",
      },
      {
        id: 2,
        title: "Render Methods trong Next.js",
        views: Math.floor(Math.random() * 1000),
        date: "2025-01-16",
      },
      {
        id: 3,
        title: "ISR - Incremental Static Regeneration",
        views: Math.floor(Math.random() * 1000),
        date: "2025-01-17",
      },
      {
        id: 4,
        title: "Tối ưu hóa performance Next.js",
        views: Math.floor(Math.random() * 1000),
        date: "2025-01-18",
      },
    ],
  };
}

// Loading component
function ArticleSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-gray-200 h-20 rounded animate-pulse"></div>
      ))}
    </div>
  );
}

async function ArticlesList() {
  const data = await fetchDynamicData();

  return (
    <div>
      <div className="bg-green-50 p-4 rounded-lg border border-green-300 mb-6">
        <p className="text-sm text-green-800">
          <strong>⏱️ Cached until next revalidation</strong>
        </p>
        <p className="text-sm text-green-800">
          Dữ liệu này được cache nhưng sẽ tự động update sau 60 giây
        </p>
      </div>

      <div className="space-y-4">
        {data.articles.map((article) => (
          <div
            key={article.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{article.title}</h3>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {article.date}
              </span>
            </div>
            <p className="text-sm text-gray-600">👁️ {article.views} views</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Last generated: {data.timestamp}
      </p>
    </div>
  );
}

// Configure ISR
export const revalidate = 60; // Revalidate every 60 seconds

export default function ISRPage() {
  const buildTime = new Date().toLocaleTimeString("vi-VN");

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Incremental Static Regeneration (ISR)
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          Kết hợp tốt nhất của SSG và SSR. HTML được cache nhưng tự động
          regenerate sau một khoảng thời gian.
        </p>

        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-300 mb-6">
          <p className="text-sm text-indigo-800">
            <strong>🔄 ISR:</strong> Trang được pre-render tại build time, nhưng
            được regenerate background every 60 seconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• ⚡ Nhanh như SSG (cached)</li>
              <li>• 🔄 Dữ liệu cập nhật định kỳ</li>
              <li>• 💰 Rẻ hơn SSR</li>
              <li>• 📊 Tốt cho SEO</li>
              <li>• 🎯 Phù hợp blog, news</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">❌ Nhược điểm</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• ⏱️ Cập nhật không real-time</li>
              <li>• 🔧 Phức tạp hơn SSG/SSR</li>
              <li>• 💾 Cần lưu trữ cache</li>
              <li>• 🌍 Background regeneration đốn server</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ISR Comparison */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">ISR Diagram</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-bold text-sm">Request 1 (Time: 0s)</p>
            <p className="text-xs text-gray-600">→ Serve cached page</p>
          </div>
          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-bold text-sm">Request 2-1000 (Time: 1-59s)</p>
            <p className="text-xs text-gray-600">→ Serve cached page (FAST!)</p>
          </div>
          <div className="border-l-4 border-amber-500 pl-4 py-2">
            <p className="font-bold text-sm">
              Background Regeneration (Time: 60s)
            </p>
            <p className="text-xs text-gray-600">
              → Fetch dữ liệu mới, generate HTML mới
            </p>
          </div>
          <div className="border-l-4 border-indigo-500 pl-4 py-2">
            <p className="font-bold text-sm">Request 1001+ (Time: 61s+)</p>
            <p className="text-xs text-gray-600">→ Serve new cached page</p>
          </div>
        </div>
      </div>

      {/* Articles List with ISR */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">
          Articles (ISR - Revalidate every 60s)
        </h2>
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticlesList />
        </Suspense>
      </div>

      {/* ISR vs Other Methods */}
      <div className="bg-blue-50 p-6 rounded-lg shadow-md mb-8 border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">Comparison Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-blue-300 bg-blue-100">
                <th className="p-3 font-bold">Aspect</th>
                <th className="p-3 font-bold">CSR</th>
                <th className="p-3 font-bold">SSR</th>
                <th className="p-3 font-bold">SSG</th>
                <th className="p-3 font-bold">ISR</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold">Render Time</td>
                <td className="p-3">Browser</td>
                <td className="p-3">Per Request</td>
                <td className="p-3">Build Time</td>
                <td className="p-3">Build + Background</td>
              </tr>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold">SEO</td>
                <td className="p-3 text-red-600">❌ Bad</td>
                <td className="p-3 text-green-600">✅ Good</td>
                <td className="p-3 text-green-600">✅ Best</td>
                <td className="p-3 text-green-600">✅ Good</td>
              </tr>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold">Speed</td>
                <td className="p-3 text-yellow-600">⚠️ Variable</td>
                <td className="p-3 text-yellow-600">⚠️ Medium</td>
                <td className="p-3 text-green-600">⚡ Ultra Fast</td>
                <td className="p-3 text-green-600">⚡ Very Fast</td>
              </tr>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold">Freshness</td>
                <td className="p-3">Real-time</td>
                <td className="p-3">Real-time</td>
                <td className="p-3">After rebuild</td>
                <td className="p-3">Per revalidate</td>
              </tr>
              <tr className="hover:bg-blue-100">
                <td className="p-3 font-bold">Scalability</td>
                <td className="p-3 text-green-600">✅ High</td>
                <td className="p-3 text-yellow-600">⚠️ Medium</td>
                <td className="p-3 text-green-600">✅ Very High</td>
                <td className="p-3 text-green-600">✅ Very High</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-purple-50 p-6 rounded-lg border border-purple-200 mb-8">
        <h3 className="font-bold text-purple-900 mb-2 text-lg">
          🎯 Khi nào dùng ISR?
        </h3>
        <ul className="text-sm text-purple-800 space-y-2">
          <li>• 📰 Blog/News - cần update định kỳ nhưng không real-time</li>
          <li>• 🛍️ E-commerce catalog - sản phẩm ít thay đổi</li>
          <li>• 📱 Mobile app landing - content cập nhật định kỳ</li>
          <li>• 📊 Dashboard - dữ liệu update mỗi phút/giờ</li>
          <li>• 📄 Documentation - cập nhật khi release mới</li>
        </ul>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/isr/page.tsx

async function fetchArticles() {
  const res = await fetch('https://api.example.com/articles', {
    next: { 
      revalidate: 60 // Revalidate every 60 seconds
    }
  });
  return res.json();
}

// Configure revalidation interval
export const revalidate = 60;

export default async function ISRPage() {
  const articles = await fetchArticles();

  return (
    <div>
      <h1>Articles</h1>
      {articles.map(article => (
        <article key={article.id}>
          <h2>{article.title}</h2>
          <p>{article.content}</p>
        </article>
      ))}
    </div>
  );
}`}
        </pre>
      </div>

      <div className="bg-yellow-50 p-6 rounded-lg mt-8 border border-yellow-200">
        <h3 className="font-bold text-yellow-900 mb-2">
          💡 Advanced: On-Demand Revalidation
        </h3>
        <p className="text-sm text-yellow-800 mb-3">
          Bạn có thể revalidate trang ngay lập tức khi dữ liệu thay đổi:
        </p>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/api/revalidate/route.ts

import { revalidatePath } from 'next/cache';

export async function POST(request: Request) {
  const secret = request.headers.get('x-api-key');
  
  if (secret !== process.env.REVALIDATE_SECRET) {
    return new Response('Unauthorized', { status: 401 });
  }

  revalidatePath('/isr'); // Revalidate immediately!
  
  return Response.json({ revalidated: true, now: Date.now() });
}`}
        </pre>
      </div>
    </div>
  );
}
