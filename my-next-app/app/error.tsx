"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="text-6xl font-bold text-red-600 mb-4">⚠️</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Something went wrong!
          </h1>
          <p className="text-gray-600 mb-4">
            {error.message || "An unexpected error occurred"}
          </p>
        </div>

        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          <p className="font-mono text-xs">
            {error.digest && `Error ID: ${error.digest}`}
          </p>
        </div>

        <button
          onClick={() => reset()}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Try again
        </button>

        <a
          href="/"
          className="block mt-4 text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Go back home
        </a>
      </div>
    </div>
  );
}
