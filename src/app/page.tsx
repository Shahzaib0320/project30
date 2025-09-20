// src/app/page.tsx
import ArticleCard from './components/ArticleCard';

const HomePage = () => {
  return (
    <div className="space-y-16">

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white rounded-lg overflow-hidden">
        <img
          src="/blogging.jpg"
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4">Welcome to ProBlog</h1>
          <p className="text-lg">Your source for modern web dev insights</p>
        </div>
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </section>

      {/* Articles Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-700">Latest Articles</h2>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <ArticleCard
            title="Getting Started with Next.js 15"
            summary="Learn how to build ultra-fast web apps with the new App Router in Next.js 15."
            date="Sep 18, 2025"
          />
          <ArticleCard
            title="TypeScript for Beginners"
            summary="This article covers the basics of TypeScript for JavaScript developers."
            date="Sep 15, 2025"
          />
          <ArticleCard
            title="Tailwind CSS Tips & Tricks"
            summary="Discover powerful Tailwind techniques to build responsive UIs quickly."
            date="Sep 10, 2025"
          />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
