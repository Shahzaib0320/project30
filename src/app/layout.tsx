// src/app/layout.tsx
import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Pro Blog Site',
  description: 'A clean site built with Next.js 15, TypeScript, and Tailwind CSS',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans">
        <header className="bg-gray-900 text-white shadow-sm">
          <nav className="container mx-auto flex justify-between items-center px-4 py-4">
            <h1 className="text-2xl font-bold">ProBlog</h1>
            <div className="space-x-6 text-sm">
              <a href="/" className="hover:text-yellow-400">Home</a>
              <a href="/about" className="hover:text-yellow-400">About</a>
              <a href="/contact" className="hover:text-yellow-400">Contact</a>
            </div>
          </nav>
        </header>

        <main className="container mx-auto px-4 py-8">{children}</main>

        <footer className="bg-gray-100 text-center text-sm text-gray-600 py-6 mt-10">
          © {new Date().getFullYear()} ProBlog. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
