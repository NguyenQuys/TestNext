"use client";

import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function CSRPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  // Fetch data trên client side
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setUsers([
          { id: 1, name: "Alice Johnson", email: "alice@example.com" },
          { id: 2, name: "Bob Smith", email: "bob@example.com" },
          { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
          { id: 4, name: "Diana Prince", email: "diana@example.com" },
        ]);
      } catch (err) {
        setError("Lỗi khi lấy dữ liệu");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Client-Side Rendering (CSR)</h1>
        <p className="text-lg text-gray-600 mb-4">
          Dữ liệu được fetch trên browser sau khi trang load xong.
        </p>

        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300 mb-6">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Note:</strong> Xem Network tab trong DevTools - dữ liệu
            tải sau khi trang render
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2">✅ Ưu điểm</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Tương tác cao (interactive)</li>
              <li>• Không cần server processing</li>
              <li>• Dễ scale</li>
              <li>• Offload tính toán sang client</li>
            </ul>
          </div>

          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="font-bold text-red-900 mb-2">❌ Nhược điểm</h3>
            <ul className="text-sm text-red-800 space-y-1">
              <li>• Không tốt cho SEO</li>
              <li>• JavaScript bắt buộc</li>
              <li>• Trang ban đầu có thể trống</li>
              <li>• Chậm trên mobile yếu</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Example */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">
          Interactive Counter (100% Client Side)
        </h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setCount((c) => c - 1)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            -
          </button>
          <span className="text-3xl font-bold w-16 text-center">{count}</span>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            +
          </button>
          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
        <p className="mt-4 text-gray-600 text-sm">
          ↑ Tất cả hoạt động trên browser, server không biết
        </p>
      </div>

      {/* Data Fetching Example */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Data Fetched on Client</h2>

        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 p-4 rounded border border-red-300 text-red-800">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div>
            <p className="text-sm text-gray-600 mb-4">
              Dữ liệu này được fetch bằng useEffect trên client
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="p-3 font-bold">ID</th>
                    <th className="p-3 font-bold">Name</th>
                    <th className="p-3 font-bold">Email</th>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-100 p-6 rounded-lg mt-8">
        <h3 className="font-bold mb-2">💻 Code Example:</h3>
        <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-x-auto text-sm">
          {`'use client';

import { useState, useEffect } from 'react';

export default function CSRPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch trên client
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/users');
      const data = await res.json();
      setData(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return loading ? <p>Loading...</p> : <div>{/* render data */}</div>;
}`}
        </pre>
      </div>
    </div>
  );
}
