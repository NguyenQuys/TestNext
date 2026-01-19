export default function FeaturesPage() {
  const features = [
    {
      title: "Image Optimization",
      description: "Automatic image optimization with next/image",
      code: `import Image from "next/image";

export default function OptimizedImage() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero"
      width={1200}
      height={600}
      priority // LCP optimization
    />
  );
}`,
    },
    {
      title: "Font Optimization",
      description: "Optimize fonts with next/font",
      code: `import { Inter, Roboto } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({ 
  weight: ["400", "700"],
  subsets: ["latin"] 
});`,
    },
    {
      title: "Script Optimization",
      description: "Load third-party scripts optimally",
      code: `import Script from "next/script";

export default function App() {
  return (
    <>
      <Script
        src="https://ga.js"
        strategy="afterInteractive" // lazyOnload, beforeInteractive
      />
    </>
  );
}`,
    },
    {
      title: "Environment Variables",
      description: "Secure and public environment variables",
      code: `// Client-accessible (public)
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Server-only (secret)
const secret = process.env.DATABASE_PASSWORD;

// In .env.local:
// NEXT_PUBLIC_APP_NAME=MyApp
// SECRET_API_KEY=secret123`,
    },
    {
      title: "Data Fetching Patterns",
      description: "Multiple ways to fetch data",
      code: `// Server Component (recommended)
async function getData() {
  const res = await fetch('...', {
    next: { revalidate: 60 } // ISR
  });
  return res.json();
}

// Client Component
'use client';
import { useEffect, useState } from 'react';

export default function Component() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('...').then(r => r.json()).then(setData);
  }, []);
}`,
    },
    {
      title: "Metadata & SEO",
      description: "Create dynamic metadata for SEO",
      code: `import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Page',
  description: 'Page description',
  openGraph: {
    type: 'website',
    url: 'https://example.com',
    title: 'My Page',
    description: 'Page description',
    images: [{ url: '/og.jpg' }],
  },
};

export default function Page() {
  return <h1>Hello</h1>;
}`,
    },
  ];

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold mb-4">Advanced Next.js Features</h1>
      <p className="text-lg text-gray-600 mb-8">
        Khám phá các tính năng advanced của Next.js
      </p>

      <div className="grid gap-8">
        {features.map((feature, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md border-l-4 border-blue-500 overflow-hidden"
          >
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{feature.title}</h2>
              <p className="text-gray-600 mb-4">{feature.description}</p>

              <div className="bg-gray-900 rounded-lg overflow-x-auto">
                <pre className="text-green-400 p-4 text-sm">
                  <code>{feature.code}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Learning Resources */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg border border-blue-200">
        <h2 className="text-2xl font-bold mb-4">📚 Resources & Tips</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-lg mb-3">Performance Tips</h3>
            <ul className="text-sm space-y-2">
              <li>✅ Use React Server Components by default</li>
              <li>✅ Optimize images with next/image</li>
              <li>✅ Pre-load fonts with next/font</li>
              <li>✅ Use ISR for frequently updated content</li>
              <li>✅ Implement Suspense boundaries</li>
              <li>✅ Code split with dynamic imports</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-3">SEO Best Practices</h3>
            <ul className="text-sm space-y-2">
              <li>✅ Use Server Components for content</li>
              <li>✅ Add metadata for all pages</li>
              <li>✅ Use structured data (JSON-LD)</li>
              <li>✅ Optimize Core Web Vitals</li>
              <li>✅ Use semantic HTML</li>
              <li>✅ Generate sitemaps</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="mt-8 bg-yellow-50 p-8 rounded-lg border border-yellow-200">
        <h2 className="text-2xl font-bold mb-4">
          ✅ Next.js Learning Checklist
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Hiểu CSR, SSR, SSG, ISR</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Tạo API Routes</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Dynamic routing [slug]</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Middleware setup</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Image optimization</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Metadata & SEO</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Environment variables</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4" />
            <span>✓ Error handling</span>
          </label>
        </div>
      </div>
    </div>
  );
}
