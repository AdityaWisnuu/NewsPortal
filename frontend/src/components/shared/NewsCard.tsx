import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/lib/mock-data";

interface NewsCardProps {
  article: NewsArticle;
  priority?: boolean;
}

export default function NewsCard({ article, priority = false }: NewsCardProps) {
  return (
    <article className="group cursor-pointer flex flex-col h-full">
      <Link href={`/news/${article.slug}`}>
        <div className="relative overflow-hidden rounded mb-3 aspect-video">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            priority={priority}
          />
        </div>
        <div className="flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-primary tracking-widest uppercase">
              {article.category}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-white leading-snug mb-2 group-hover:underline decoration-primary decoration-1 underline-offset-4">
            {article.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 mt-auto">
            {article.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
