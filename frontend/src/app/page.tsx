import Navbar from "@/components/layout/Navbar";
import BreakingNewsTicker from "@/components/layout/BreakingNewsTicker";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/homepage/HeroSection";
import NewsCard from "@/components/shared/NewsCard";
import TrendingSidebar from "@/components/homepage/TrendingSidebar";
import { mockArticles, trendingArticles } from "@/lib/mock-data";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const heroArticle = mockArticles[0];
  const featuredArticles = mockArticles.slice(1, 4);
  const secondaryArticles = mockArticles.slice(4);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <BreakingNewsTicker />

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Hero & Sub-grid (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Hero Section */}
            <HeroSection article={heroArticle} />

            {/* Sub-Grid Stories (3 smaller stories) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>

            {/* Secondary Section Divider */}
            <div className="w-full h-px bg-border-dark my-4"></div>

            {/* Additional Grid Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex gap-4 group cursor-pointer"
                >
                  <Link
                    href={`/news/${article.slug}`}
                    className="flex gap-4 w-full"
                  >
                    <div className="w-1/3 relative overflow-hidden rounded aspect-[4/3]">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                      />
                    </div>
                    <div className="w-2/3 py-1">
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase block mb-1">
                        {article.category}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-white leading-tight mb-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mb-2">
                        {article.excerpt}
                      </p>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(article.publishedAt).toLocaleTimeString(
                          "en-US",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}{" "}
                        GMT
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Sidebar (4 cols) */}
          <TrendingSidebar articles={trendingArticles} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
