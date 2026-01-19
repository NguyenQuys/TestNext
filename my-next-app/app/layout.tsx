import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Learning - CSR, SSR, SSG, ISR",
  description: "Tìm hiểu các rendering methods trong Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="bg-gray-50">
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="font-bold text-2xl text-blue-600">
                Next.js Learning
              </Link>
              <ul className="flex space-x-6 text-sm">
                <li>
                  <Link href="/" className="hover:text-blue-600 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/csr" className="hover:text-blue-600 transition">
                    CSR
                  </Link>
                </li>
                <li>
                  <Link href="/ssr" className="hover:text-blue-600 transition">
                    SSR
                  </Link>
                </li>
                <li>
                  <Link href="/ssg" className="hover:text-blue-600 transition">
                    SSG
                  </Link>
                </li>
                <li>
                  <Link href="/isr" className="hover:text-blue-600 transition">
                    ISR
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-blue-600 transition">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/api-example"
                    className="hover:text-blue-600 transition"
                  >
                    API
                  </Link>
                </li>
                <li>
                  <Link
                    href="/features"
                    className="hover:text-blue-600 transition"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/glossary"
                    className="hover:text-blue-600 transition"
                  >
                    Glossary
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto p-4">{children}</main>

        <footer className="bg-gray-800 text-white mt-12">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center">
            <p>© 2026 Next.js Learning. Tìm hiểu Next.js rendering methods</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
