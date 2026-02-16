import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/lib/mock-data";

interface HeroSectionProps {
  article: NewsArticle;
}

export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <Link href={`/news/${article.slug}`}>
      <article className="relative group cursor-pointer overflow-hidden rounded-lg aspect-[16/9] lg:aspect-[21/9]">
        <div className="absolute inset-0 bg-slate-800">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            priority
          />
        </div>
        <div className="absolute inset-0 noir-overlay"></div>
        <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full md:w-3/4">
          <span className="inline-block px-2 py-0.5 bg-primary/10 border border-primary/40 text-primary text-[10px] font-bold tracking-widest uppercase mb-3 backdrop-blur-sm rounded">
            {article.category}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
            {article.title}
          </h1>
          <p className="text-slate-300 text-sm md:text-base font-display line-clamp-2 mb-4 max-w-xl">
            {article.excerpt}
          </p>
          <div className="flex items-center text-xs text-slate-400 font-mono">
            <span className="text-primary mr-2">
              BY {article.author.name.toUpperCase()}
            </span>
            <span>• {article.readingTime} MIN READ</span>
            <span className="mx-2">•</span>
            <span>
              {new Date(article.publishedAt)
                .toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
                .toUpperCase()}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
