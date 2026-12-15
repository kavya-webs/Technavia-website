import React from "react";
import { notFound } from "next/navigation";
import { BookSection } from "@/components/sections/BookSection";
import { RichArticleRenderer } from "@/components/blog/RichArticleRenderer";
import { ARTICLES, DRAFT_ARTICLES } from "@/lib/data";

export function generateStaticParams() {
  return DRAFT_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = DRAFT_ARTICLES.find((a) => a.slug === slug);
  if (!post) return { title: "Draft Not Found", robots: { index: false, follow: false } };

  return {
    title: `[Draft] ${post.seoTitle || post.title}`,
    description: post.seoDescription || post.excerpt,
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
  };
}

export default async function BlogDraftPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = DRAFT_ARTICLES.find((a) => a.slug === slug);

  if (!post) {
    notFound();
  }

  const sameCategory = ARTICLES.filter((a) => a.category === post.category);
  const fallbackOthers = ARTICLES.filter((a) => a.category !== post.category);
  const related = [...sameCategory, ...fallbackOthers].slice(0, 2);

  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5] pt-[92px]">
      <RichArticleRenderer post={post} relatedArticles={related} isDraft={true} />
      <BookSection />
    </div>
  );
}
