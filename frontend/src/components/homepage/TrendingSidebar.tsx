import Link from "next/link";
import type { NewsArticle } from "@/lib/mock-data";

interface TrendingSidebarProps {
  articles: NewsArticle[];
}

export default function TrendingSidebar({ articles }: TrendingSidebarProps) {
  return (
    <div className="lg:col-span-4 pl-0 lg:pl-4">
      <div className="sticky top-6">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between mb-6 border-b border-primary/30 pb-2">
          <h2 className="font-serif text-xl font-bold text-white">
            Top 5 Trending
          </h2>
          <span className="h-2 w-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,255,0.8)]"></span>
        </div>

        {/* Trending List */}
        <div className="flex flex-col space-y-6">
          {articles.map((article, index) => (
            <Link
              key={article.id}
              href={`/news/${article.slug}`}
              className="group flex items-start space-x-4"
            >
              <span className="font-mono text-3xl font-bold text-primary/20 group-hover:text-primary transition-colors leading-none -mt-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div
                className={`${
                  index < articles.length - 1
                    ? "border-b border-border-dark pb-4"
                    : "pb-2"
                } w-full`}
              >
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1 block">
                  {article.category}
                </span>
                <h4 className="font-serif text-lg text-white group-hover:text-primary transition-colors leading-snug">
                  {article.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter Mini-Card */}
        <div className="mt-8 p-6 bg-surface-dark border border-border-dark rounded-lg">
          <h3 className="font-serif text-lg text-white mb-2">
            The Daily Brief
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Get the noir perspective delivered to your encrypted inbox every
            morning.
          </p>
          <div className="flex">
            <input
              className="w-full bg-background-dark border border-border-dark text-white text-xs px-3 py-2 focus:outline-none focus:border-primary rounded-l-sm"
              placeholder="email@address.com"
              type="email"
            />
            <button className="bg-primary hover:bg-primary/90 text-background-dark font-bold text-xs uppercase px-4 py-2 rounded-r-sm transition-colors">
              Join
            </button>
          </div>
        </div>

        {/* Ad Space Placeholder (Noir Style) */}
        <div className="mt-8 aspect-square w-full bg-gradient-to-br from-slate-900 to-black border border-border-dark flex items-center justify-center relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="text-center z-10 p-4">
            <p className="text-primary text-xs tracking-[0.2em] mb-2 uppercase">
              Sponsored
            </p>
            <p className="font-serif text-xl text-white italic">
              &quot;Silence is the ultimate luxury.&quot;
            </p>
            <p className="text-slate-500 text-xs mt-4 tracking-widest uppercase group-hover:text-primary transition-colors">
              Acoustic dampeners v9
            </p>
          </div>
          <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/30 transition-all duration-500"></div>
        </div>
      </div>
    </div>
  );
}
