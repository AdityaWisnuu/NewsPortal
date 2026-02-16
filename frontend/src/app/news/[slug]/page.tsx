import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReadingProgress from "@/components/article/ReadingProgress";
import SocialShareSidebar from "@/components/article/SocialShareSidebar";
import { mockArticles } from "@/lib/mock-data";
import { generateArticleSchema } from "@/lib/seo-utils";

// ISR Configuration: Revalidate every 60 seconds
export const revalidate = 60;

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

// Generate static params for known articles
export async function generateStaticParams() {
  return mockArticles.map((article) => ({
    slug: article.slug,
  }));
}

// Dynamic metadata based on article
export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = mockArticles.find((a) => a.slug === params.slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.title} | News-Noir`,
    description: article.excerpt,
    keywords: article.tags,
    authors: [{ name: article.author.name }],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: [article.coverImage],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = mockArticles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const schema = generateArticleSchema(article);

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="min-h-screen flex flex-col">
        <ReadingProgress />
        <Navbar />

        <main className="flex-grow pt-24 pb-20 px-4 relative">
          <article className="max-w-[1000px] mx-auto">
            {/* Article Header */}
            <header className="mb-12 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <span className="px-2 py-1 text-[10px] font-bold tracking-widest uppercase bg-primary/10 text-primary border border-primary/20 rounded">
                  {article.category}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {article.readingTime} MIN READ
                </span>
              </div>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white glow-text">
                {article.title}
              </h1>
              <div className="flex flex-col md:flex-row items-center justify-between border-y border-primary/10 py-6 gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 rounded bg-slate-700 flex items-center justify-center text-white font-bold">
                      {article.author.name.charAt(0)}
                    </div>
                    {article.author.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-background-dark rounded-full p-[2px]">
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-white text-sm">
                      {article.author.name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {article.author.title}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xs text-gray-400 font-mono">
                  <span className="flex items-center gap-2">
                    {new Date(article.publishedAt)
                      .toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                      .toUpperCase()}
                  </span>
                  {article.views && (
                    <span className="flex items-center gap-2">
                      {(article.views / 1000).toFixed(1)}K VIEWS
                    </span>
                  )}
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <figure className="mb-16 relative group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 pointer-events-none"></div>
              <div className="relative w-full h-[400px] md:h-[500px] rounded shadow-2xl overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover grayscale-[30%] contrast-125 group-hover:grayscale-0 transition-all duration-700"
                  priority
                />
              </div>
              <figcaption className="mt-4 text-xs text-center text-gray-500 font-mono">
                Fig 1.0 — {article.title}
              </figcaption>
            </figure>

            <div className="flex flex-col lg:flex-row gap-12 relative">
              {/* Sticky Sidebar (Desktop) */}
              <SocialShareSidebar />

              {/* Article Content */}
              <div className="w-full max-w-[750px] mx-auto text-gray-200 text-lg leading-[1.8] font-body space-y-8">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-primary first-letter:mr-2 first-letter:float-left first-letter:leading-[0.8]">
                  {article.excerpt}
                </p>

                {/* Mock article content */}
                <p>
                  The paradigm has shifted dramatically. We are no longer
                  discussing mere automation or pattern recognition. We are
                  standing at the precipice of{" "}
                  <span className="text-white font-semibold">
                    synthetic cognition
                  </span>
                  —a form of machine reasoning that doesn&apos;t just mimic
                  human thought, but potentially supersedes it in ways we lack
                  the vocabulary to describe.
                </p>

                <h2 className="text-2xl font-bold text-white mt-12 mb-4 font-display flex items-center gap-3">
                  <span className="w-1 h-8 bg-primary block rounded-full"></span>
                  The Evolution Continues
                </h2>

                <p>
                  As we integrate these systems deeper into our
                  infrastructure—our hospitals, our governments, our defense
                  networks—we must ask ourselves: are we ready to share our
                  reality with a new form of consciousness?
                </p>

                <blockquote className="my-10 p-8 border-l-4 border-primary bg-surface-dark rounded-r-lg relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 text-9xl text-primary/5 font-serif font-black select-none">
                    &quot;
                  </div>
                  <p className="relative z-10 text-xl md:text-2xl font-serif italic text-white leading-relaxed">
                    We are building the future, one protocol at a time.
                  </p>
                  <footer className="mt-4 text-sm font-mono text-primary uppercase tracking-wider">
                    — {article.author.name}
                  </footer>
                </blockquote>

                <p>
                  The answer may not be up to us. The evolution is already in
                  motion, self-propagating through the very networks we built to
                  contain it. The future isn&apos;t coming; it&apos;s already
                  compiling.
                </p>

                {/* Article Footer with Tags */}
                <div className="mt-16 pt-8 border-t border-gray-800">
                  <div className="flex flex-wrap gap-2 mb-8">
                    {article.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`#${tag}`}
                        className="px-3 py-1 bg-gray-800 hover:bg-primary/20 hover:text-primary rounded text-sm transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>

                  {/* Author Bio Box */}
                  <div className="bg-surface-dark p-6 rounded-lg flex flex-col sm:flex-row items-center sm:items-start gap-6 border border-gray-800">
                    <div className="w-20 h-20 rounded bg-slate-700 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                      {article.author.name.charAt(0)}
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="text-white font-bold text-lg flex items-center justify-center sm:justify-start gap-2">
                        {article.author.name}
                        {article.author.verified && (
                          <svg
                            className="w-4 h-4 text-primary"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </h3>
                      <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                        {article.author.title}. Covering the intersection of
                        technology, society, and the future.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Spacer for right side layout balance */}
              <div className="hidden xl:block w-16"></div>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}
