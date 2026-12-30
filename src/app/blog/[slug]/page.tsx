import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { generatedArticles, getArticle } from "@/lib/articles";
import { createPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return generatedArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.custom) return {};

  return createPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: article.path,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    articleSection: article.category,
    keywords: article.keywords,
    ogEyebrow: "المدونة الهندسية — هدير الشرق",
    ogTitle: article.headline,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.custom) notFound();

  return <ArticlePage article={article} />;
}
