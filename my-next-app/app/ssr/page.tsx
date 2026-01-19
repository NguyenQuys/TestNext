import { Suspense } from "react";

// Simulating a data fetch
async function fetchUserData() {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    { id: 1, name: "Alice", email: "alice@example.com", role: "Admin" },
    { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
    { id: 3, name: "Charlie", email: "charlie@example.com", role: "User" },
    { id: 4, name: "Diana", email: "diana@example.com", role: "Moderator" },
  ];
}

// Loading component
function UserSkeleton() {
  return (
    <div className="space-y-2">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
      ))}
    </div>
  );
}

// Component that fetches data
async function UsersList() {
  const users = await fetchUserData();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b-2 border-gray-300 bg-gray-50">
            <th className="p-3 font-bold">ID</th>
            <th className="p-3 font-bold">Name</th>
            <th className="p-3 font-bold">Email</th>
            <th className="p-3 font-bold">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-b border-gray-200 hover:bg-gray-50"
            >
              <td className="p-3">{user.id}</td>
              <td className="p-3 font-medium">{user.name}</td>
              <td className="p-3 text-blue-600">{user.email}</td>
              <td className="p-3">
                <span
                  className={`px-2 py-1 rounded text-xs font-bold text-white ${
                    user.role === "Admin"
                      ? "bg-red-500"
                      : user.role === "Moderator"
                        ? "bg-orange-500"
                        : "bg-blue-500"
                  }`}
                >
                  {user.role}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SSRPage() {
  const currentTime = new Date().toLocaleTimeString("vi-VN");

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Server-Side Rendering (SSR)</h1>
        <p className="text-lg text-gray-600 mb-4">
          Dữ liệu được fetch trên server mỗi lần request. Trang HTML được render
          hoàn chỉnh trên server.
        </p>

        <div className="bg-green-50 p-4 rounded-lg border border-green-300 mb-6">
          <p className="text-sm text-green-800">
            <strong>✅ Server Time:</strong> {currentTime}
          </p>
          <p className="text-sm text-green-800">
            Trang này được render trên server và gửi HTML hoàn chỉnh đến browser
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Tốt cho SEO</li>
              <li>• Dữ liệu luôn mới nhất</li>
              <li>• Có thể access database trực tiếp</li>
              <li>• Trang hiển thị nhanh (HTML đầy đủ)</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">❌ Nhược điểm</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• Server phải render mỗi request</li>
              <li>• TTFB (Time to First Byte) cao</li>
              <li>• Khó scale nếu traffic cao</li>
              <li>• Tương tác chậm nếu server chậm</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dynamic timestamp */}
      <div className="bg-blue-50 p-6 rounded-lg shadow-md mb-8 border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">Dữ liệu Dynamic</h2>
        <p className="text-gray-700 mb-4">
          Giá trị này thay đổi mỗi khi trang được reload (F5). Nó được render
          trên server:
        </p>
        <div className="bg-white p-4 rounded border-l-4 border-blue-500">
          <p className="text-lg font-mono">
            Render time:{" "}
            <span className="font-bold text-blue-600">{currentTime}</span>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Thử reload trang (F5) để thấy giá trị thay đổi
          </p>
        </div>
      </div>

      {/* Users table with Suspense */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">
          Dữ liệu Server (Async Components)
        </h2>
        <p className="text-sm text-gray-600 mb-4">
          React Server Component - Fetch data trực tiếp từ database/API
        </p>

        <Suspense fallback={<UserSkeleton />}>
          <UsersList />
        </Suspense>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg mt-8">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/ssr/page.tsx (Server Component)

async function UsersList() {
  // Fetch trên server
  const res = await fetch('https://api.example.com/users', {
    next: { revalidate: 0 } // Không cache - luôn fetch lại
  });
  const users = await res.json();

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}

export default function SSRPage() {
  return (
    <Suspense fallback={<Loading />}>
      <UsersList />
    </Suspense>
  );
}`}
        </pre>
      </div>

      <div className="bg-purple-50 p-6 rounded-lg mt-8 border border-purple-200">
        <h3 className="font-bold text-purple-900 mb-2">🔍 Khi nào dùng SSR?</h3>
        <ul className="text-sm text-purple-800 space-y-2">
          <li>• 🛍️ E-commerce: Trang sản phẩm cần SEO tốt</li>
          <li>• 📰 News: Tin tức thay đổi liên tục</li>
          <li>• 👤 Profile: Dữ liệu user-specific</li>
          <li>• 🔐 Authenticated: Cần kiểm tra auth trên server</li>
          <li>• 🗄️ Data-heavy: Fetch từ database phức tạp</li>
        </ul>
      </div>
    </div>
  );
}
