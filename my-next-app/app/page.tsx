import Link from "next/link";

export default function Home() {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Next.js Rendering Methods</h1>
        <p className="text-xl text-gray-600 mb-8">
          Tìm hiểu về các cách render trang web trong Next.js 14+
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* CSR */}
        <Link
          href="/csr"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-red-500"
        >
          <div className="group-hover:text-red-600 transition">
            <h2 className="text-2xl font-bold mb-2">CSR</h2>
            <p className="text-gray-600 text-sm">
              Client-Side Rendering - Render hoàn toàn trên browser
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ Tương tác cao</li>
              <li>✓ JS chạy trên client</li>
              <li>✗ Không tốt cho SEO</li>
            </ul>
          </div>
        </Link>

        {/* SSR */}
        <Link
          href="/ssr"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-blue-500"
        >
          <div className="group-hover:text-blue-600 transition">
            <h2 className="text-2xl font-bold mb-2">SSR</h2>
            <p className="text-gray-600 text-sm">
              Server-Side Rendering - Render mỗi request trên server
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ Tốt cho SEO</li>
              <li>✓ Dữ liệu luôn mới</li>
              <li>✗ Server phải tính toán mỗi request</li>
            </ul>
          </div>
        </Link>

        {/* SSG */}
        <Link
          href="/ssg"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-green-500"
        >
          <div className="group-hover:text-green-600 transition">
            <h2 className="text-2xl font-bold mb-2">SSG</h2>
            <p className="text-gray-600 text-sm">
              Static Site Generation - Tạo HTML tĩnh tại build time
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ Siêu nhanh</li>
              <li>✓ Có thể cache dài hạn</li>
              <li>✗ Phải rebuild để update</li>
            </ul>
          </div>
        </Link>

        {/* ISR */}
        <Link
          href="/isr"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-purple-500"
        >
          <div className="group-hover:text-purple-600 transition">
            <h2 className="text-2xl font-bold mb-2">ISR</h2>
            <p className="text-gray-600 text-sm">
              Incremental Static Regeneration - Cập nhật trang tĩnh mà không
              rebuild
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ Nhanh như SSG</li>
              <li>✓ Cập nhật tự động theo thời gian</li>
              <li>✓ Kết hợp SSG và SSR</li>
            </ul>
          </div>
        </Link>

        {/* API Routes */}
        <Link
          href="/api-example"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-orange-500"
        >
          <div className="group-hover:text-orange-600 transition">
            <h2 className="text-2xl font-bold mb-2">API Routes</h2>
            <p className="text-gray-600 text-sm">
              Tạo API endpoints trong thư mục app/api
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ RESTful API</li>
              <li>✓ Route handlers</li>
              <li>✓ Middleware</li>
            </ul>
          </div>
        </Link>

        {/* Dynamic Routes */}
        <Link
          href="/blog"
          className="group p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-l-4 border-pink-500"
        >
          <div className="group-hover:text-pink-600 transition">
            <h2 className="text-2xl font-bold mb-2">Dynamic Routes</h2>
            <p className="text-gray-600 text-sm">
              Routes với parameters động [id], [slug]
            </p>
            <ul className="mt-3 text-xs text-gray-500 space-y-1">
              <li>✓ Flexible routing</li>
              <li>✓ Catch-all routes</li>
              <li>✓ Optional catch-all</li>
            </ul>
          </div>
        </Link>
      </div>

      <div className="bg-blue-50 p-8 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">Key Differences</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-blue-300">
                <th className="text-left p-3 font-bold">Method</th>
                <th className="text-left p-3 font-bold">Render Time</th>
                <th className="text-left p-3 font-bold">Update Frequency</th>
                <th className="text-left p-3 font-bold">SEO</th>
                <th className="text-left p-3 font-bold">Performance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold text-red-600">CSR</td>
                <td className="p-3">Browser</td>
                <td className="p-3">Real-time</td>
                <td className="p-3">❌</td>
                <td className="p-3">Phụ thuộc device</td>
              </tr>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold text-blue-600">SSR</td>
                <td className="p-3">Server (mỗi request)</td>
                <td className="p-3">Real-time</td>
                <td className="p-3">✅</td>
                <td className="p-3">Tùy server</td>
              </tr>
              <tr className="border-b border-blue-100 hover:bg-blue-100">
                <td className="p-3 font-bold text-green-600">SSG</td>
                <td className="p-3">Build time</td>
                <td className="p-3">Rebuild</td>
                <td className="p-3">✅</td>
                <td className="p-3">⚡ Siêu nhanh</td>
              </tr>
              <tr className="hover:bg-blue-100">
                <td className="p-3 font-bold text-purple-600">ISR</td>
                <td className="p-3">Build + Background</td>
                <td className="p-3">Định kỳ</td>
                <td className="p-3">✅</td>
                <td className="p-3">⚡ Nhanh</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
