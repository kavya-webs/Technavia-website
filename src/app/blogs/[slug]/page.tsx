import React from "react";
import { notFound } from "next/navigation";
import { BookSection } from "@/components/sections/BookSection";
import { ArticleJsonLd, BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { RichArticleRenderer } from "@/components/blog/RichArticleRenderer";
import { ARTICLES } from "@/lib/data";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = ARTICLES.find((a) => a.slug === slug);
  if (!post) return { title: "Guide Not Found" };

  const fullImageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `https://technaviatechnology.com${post.coverImage}`;

  const resolvedTitle =
    post.seoTitle ||
    (post.title.length <= 44 ? `${post.title} | Technavia` : post.title);
  const resolvedDescription = post.seoDescription || post.excerpt;

  return {
    title: {
      absolute: resolvedTitle,
    },
    description: resolvedDescription,
    alternates: {
      canonical: `https://technaviatechnology.com/blogs/${slug}`,
    },
    openGraph: {
      title: post.seoTitle || `${post.title} | Technavia Technology Insights`,
      description: resolvedDescription,
      url: `https://technaviatechnology.com/blogs/${slug}`,
      type: "article",
      images: [
        {
          url: fullImageUrl,
          alt: post.coverImageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || `${post.title} | Technavia Technology Insights`,
      description: resolvedDescription,
      images: [fullImageUrl],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = ARTICLES.findIndex((a) => a.slug === slug);
  const post = currentIndex >= 0 ? ARTICLES[currentIndex] : undefined;

  if (!post) {
    notFound();
  }

  // Rotate starting from the next article so all articles receive incoming related links,
  // prioritizing articles in the same category first.
  const rotatedOthers = Array.from(
    { length: ARTICLES.length - 1 },
    (_, offset) => ARTICLES[(currentIndex + 1 + offset) % ARTICLES.length]
  );
  const sameCategory = rotatedOthers.filter((a) => a.category === post.category);
  const otherCategory = rotatedOthers.filter((a) => a.category !== post.category);
  const related = [...sameCategory, ...otherCategory].slice(0, 2);

  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5] pt-[92px]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Insights", item: "/blogs" },
          { name: post.title, item: `/blogs/${slug}` },
        ]}
      />
      <ArticleJsonLd
        title={post.title}
        excerpt={post.seoDescription || post.excerpt}
        datePublished={post.publishedIso || post.date}
        dateModified={post.updatedIso}
        slug={post.slug}
        coverImage={post.coverImage}
        authorName={post.author.name}
        schemaType={post.sections && post.sections.length > 0 ? "BlogPosting" : "TechArticle"}
      />
      {post.faqs && post.faqs.length > 0 && (
        <FaqJsonLd
          pageUrl={`https://technaviatechnology.com/blogs/${slug}`}
          faqs={post.faqs}
        />
      )}

      <RichArticleRenderer post={post} relatedArticles={related} />

      <BookSection />
    </div>
  );
}
