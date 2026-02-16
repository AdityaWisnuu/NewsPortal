import type { NewsArticle } from "./mock-data";

export function generateArticleSchema(article: NewsArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.title,
    },
    publisher: {
      "@type": "Organization",
      name: "News-Noir Media Group",
      logo: {
        "@type": "ImageObject",
        url: "https://news-noir.com/logo.png",
      },
    },
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount: article.readingTime * 250, // Estimate ~250 words per minute
  };
}

export function generateBreadcrumbSchema(
  category: string,
  title: string,
  slug: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://news-noir.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category,
        item: `https://news-noir.com/category/${category.toLowerCase()}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `https://news-noir.com/news/${slug}`,
      },
    ],
  };
}
