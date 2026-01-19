// Cached data at build time
async function fetchStaticData() {
  // This is generated at build time and cached
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    products: [
      { id: 1, name: "Laptop", price: "$999", stock: 15 },
      { id: 2, name: "Mouse", price: "$25", stock: 42 },
      { id: 3, name: "Keyboard", price: "$79", stock: 28 },
      { id: 4, name: "Monitor", price: "$299", stock: 8 },
      { id: 5, name: "Headphones", price: "$149", stock: 35 },
    ],
    lastUpdated: "2025-01-19 14:30:00",
  };
}

// Configure static generation
export const revalidate = false; // Static generation - no revalidation

export default async function SSGPage() {
  const data = await fetchStaticData();

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Static Site Generation (SSG)
        </h1>
        <p className="text-lg text-gray-600 mb-4">
          HTML được tạo ra một lần tại build time và được serve cho tất cả user.
        </p>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-300 mb-6">
          <p className="text-sm text-purple-800">
            <strong>📦 Build Time:</strong> Trang này được sinh tại build time
          </p>
          <p className="text-sm text-purple-800">
            Tất cả user nhận cùng một HTML tĩnh (siêu nhanh!)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• ⚡ Siêu nhanh (CDN-friendly)</li>
              <li>• 💰 Rẻ - ít server resource</li>
              <li>• 🔒 An toàn - bất biến</li>
              <li>• 📈 Tốt cho SEO</li>
              <li>• 🌍 Scale to millions</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">❌ Nhược điểm</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• ⏱️ Phải rebuild để update</li>
              <li>• 📊 Không tốt cho dữ liệu thường xuyên thay đổi</li>
              <li>• 🛍️ Không phù hợp user-specific content</li>
              <li>• 🔑 Không thể access secrets an toàn</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Static Data Display */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">Products (Static Data)</h2>
        <p className="text-sm text-gray-600 mb-4">
          Dữ liệu này được tạo tại build time. Nó không thay đổi cho đến khi
          rebuild.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.products.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg mb-2">{product.name}</h3>
              <p className="text-2xl font-bold text-blue-600 mb-2">
                {product.price}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Stock: <span className="font-bold">{product.stock}</span>
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs font-bold text-white ${
                    product.stock > 20
                      ? "bg-green-500"
                      : product.stock > 10
                        ? "bg-yellow-500"
                        : "bg-red-500"
                  }`}
                >
                  {product.stock > 20
                    ? "In Stock"
                    : product.stock > 10
                      ? "Low Stock"
                      : "Almost Gone"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Last generated: {data.lastUpdated}
        </p>
      </div>

      {/* Cache Info */}
      <div className="bg-green-50 p-6 rounded-lg shadow-md mb-8 border border-green-200">
        <h2 className="text-2xl font-bold mb-4">🚀 Performance Benefits</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded border-l-4 border-green-500">
            <p className="font-bold text-green-700">
              TTFB (Time to First Byte)
            </p>
            <p className="text-3xl font-bold text-green-600">&lt;10ms</p>
            <p className="text-xs text-gray-600">Lấy từ CDN gần nhất</p>
          </div>
          <div className="bg-white p-4 rounded border-l-4 border-blue-500">
            <p className="font-bold text-blue-700">Bundle Size</p>
            <p className="text-3xl font-bold text-blue-600">Minimal</p>
            <p className="text-xs text-gray-600">Chỉ HTML + minimal JS</p>
          </div>
          <div className="bg-white p-4 rounded border-l-4 border-purple-500">
            <p className="font-bold text-purple-700">Server Load</p>
            <p className="text-3xl font-bold text-purple-600">Zero</p>
            <p className="text-xs text-gray-600">Serve từ CDN cache</p>
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-amber-50 p-6 rounded-lg border border-amber-200 mb-8">
        <h3 className="font-bold text-amber-900 mb-2 text-lg">
          🎯 Khi nào dùng SSG?
        </h3>
        <ul className="text-sm text-amber-800 space-y-2">
          <li>• 📚 Blog/Documentation - nội dung thay đổi ít</li>
          <li>• 📋 Landing pages - static content</li>
          <li>• 📖 E-book pages - không cần real-time</li>
          <li>• 🏢 Company website - thay đổi ít</li>
          <li>• 📑 Static reports - generated once</li>
          <li>• 🎨 Portfolio/Resume - không thay đổi</li>
        </ul>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/ssg/page.tsx

async function fetchStaticData() {
  const res = await fetch('https://api.example.com/products', {
    next: { 
      revalidate: false // Không revalidate - hoàn toàn static
    }
  });
  return res.json();
}

export const revalidate = false; // Force static generation

export default async function SSGPage() {
  const data = await fetchStaticData();

  return (
    <div>
      <h1>Products</h1>
      {data.products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}`}
        </pre>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg mt-8 border border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">
          💡 Tip: Dynamic Routes with SSG
        </h3>
        <p className="text-sm text-blue-800 mb-3">
          SSG cũng hoạt động với dynamic routes! Dùng{" "}
          <code className="bg-white px-2 py-1 rounded">
            generateStaticParams()
          </code>
          :
        </p>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`export async function generateStaticParams() {
  const products = await fetch('...').then(r => r.json());
  
  return products.map(product => ({
    id: String(product.id)
  }));
}

export default async function ProductPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  // Page generated for each product
}`}
        </pre>
      </div>
    </div>
  );
}
