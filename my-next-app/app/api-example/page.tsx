"use client";

import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function APIExamplePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "User" });
  const [error, setError] = useState<string | null>(null);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Create user
  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError(null);
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (!res.ok) throw new Error("Failed to create user");

      const createdUser = await res.json();
      setUsers([...users, createdUser]);
      setNewUser({ name: "", email: "", role: "User" });
    } catch (err) {
      setError("Failed to create user");
    }
  };

  // Delete user
  const deleteUser = async (id: number) => {
    try {
      setError(null);
      const res = await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) throw new Error("Failed to delete user");

      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      setError("Failed to delete user");
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">API Routes & RESTful API</h1>
        <p className="text-lg text-gray-600 mb-4">
          Tạo API endpoints trong thư mục app/api với Route Handlers
        </p>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-300 mb-6">
          <p className="text-sm text-blue-800">
            <strong>📡 API Endpoints:</strong> GET, POST, PUT, DELETE /api/users
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Backend trong Next.js</li>
              <li>• TypeScript support</li>
              <li>• Middleware support</li>
              <li>• Cookies & headers access</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">⚠️ Chú ý</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• Không access database trực tiếp</li>
              <li>• Không lưu trữ file user uploads</li>
              <li>• Cần CORS config</li>
              <li>• Rate limiting cần setup</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Create User Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">Create User (POST)</h2>
        <form onSubmit={createUser} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            >
              <option>User</option>
              <option>Admin</option>
              <option>Moderator</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Create User
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 p-4 rounded border border-red-300 text-red-800 mb-6">
          {error}
        </div>
      )}

      {/* Users List */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Users List (GET)</h2>
          <button
            onClick={fetchUsers}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            {loading ? "Loading..." : "Fetch Users"}
          </button>
        </div>

        {loading && <p>Loading...</p>}

        {users.length === 0 && !loading && (
          <p className="text-gray-600">
            No users. Click "Fetch Users" to load.
          </p>
        )}

        {users.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-gray-300 bg-gray-50">
                  <th className="p-3 font-bold">ID</th>
                  <th className="p-3 font-bold">Name</th>
                  <th className="p-3 font-bold">Email</th>
                  <th className="p-3 font-bold">Role</th>
                  <th className="p-3 font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="p-3">{user.id}</td>
                    <td className="p-3">{user.name}</td>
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
                    <td className="p-3">
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Code Example */}
      <div className="bg-gray-100 p-6 rounded-lg mb-8">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`// app/api/users/route.ts

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  // Logic here
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Create logic
  return NextResponse.json(newUser, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const body = await request.json();
  
  // Delete logic
  return NextResponse.json({ success: true });
}`}
        </pre>
      </div>

      <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
        <h3 className="font-bold text-purple-900 mb-2 text-lg">
          🔌 API Best Practices
        </h3>
        <ul className="text-sm text-purple-800 space-y-2">
          <li>• ✅ Validate input từ client</li>
          <li>• ✅ Return proper HTTP status codes</li>
          <li>• ✅ Add error handling & logging</li>
          <li>• ✅ Implement authentication/authorization</li>
          <li>• ✅ Add rate limiting</li>
          <li>• ✅ Document API endpoints</li>
          <li>• ✅ Use TypeScript cho type safety</li>
        </ul>
      </div>
    </div>
  );
}
