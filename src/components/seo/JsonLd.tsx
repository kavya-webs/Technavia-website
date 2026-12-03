import React from "react";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://technaviatechnology.com/#organization",
        "name": "Technavia Technology",
        "alternateName": ["TECHNAVIA"],
        "disambiguatingDescription":
          "Technavia Technology (technaviatechnology.com) is a digital growth and technology partner based in Surat, Gujarat, India serving Indian and international businesses across SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Website Development & Optimization, and AI & Workflow Automation — unaffiliated with Technavia Pvt Ltd or Technavio market research.",
        "url": "https://technaviatechnology.com",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://technaviatechnology.com/#logo",
          "url": "https://technaviatechnology.com/logo.png",
          "caption": "Technavia Technology Logo",
        },
        "description":
          "Technavia Technology is a digital growth and technology partner helping businesses get found in search, earn trust in AI answers (AEO & GEO), improve website conversion, and streamline lead workflows.",
        "slogan": "Search visibility. Better websites. Smarter growth systems.",
        "email": "inquiry@technaviatechnology.com",
        "telephone": "+91 7048617190",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "202 Cyber City Corporate Office, Mota Varachha Main Road, Utran",
          "addressLocality": "Surat",
          "addressRegion": "Gujarat",
          "postalCode": "394105",
          "addressCountry": "IN",
        },
        "areaServed": "Worldwide",
        "founder": {
          "@type": "Person",
          "name": "Kavya Mavani",
          "jobTitle": "Lead Web Architect & Founder",
          "email": "kavyamavaniweb@gmail.com",
        },
        "sameAs": [
          "https://www.linkedin.com/company/technavia-technology/",
          "https://www.crunchbase.com/organization/technavia-b25e",
          "https://clutch.co/profile/technavia-technology",
          "https://www.goodfirms.co/company/technavia-technology",
          "https://www.instagram.com/technavia/",
          "https://www.pinterest.com/technaviatechnology/",
        ],
        "knowsAbout": [
          {
            "@type": "Thing",
            "name": "Search Engine Optimization",
            "sameAs": "https://en.wikipedia.org/wiki/Search_engine_optimization",
          },
          {
            "@type": "Thing",
            "name": "Answer Engine Optimization",
            "sameAs": "https://en.wikipedia.org/wiki/Search_engine_optimization",
          },
          {
            "@type": "Thing",
            "name": "Generative Engine Optimization",
            "sameAs": "https://en.wikipedia.org/wiki/Search_engine_optimization",
          },
          {
            "@type": "Thing",
            "name": "Website Design",
            "sameAs": "https://en.wikipedia.org/wiki/Web_design",
          },
          {
            "@type": "Thing",
            "name": "E-Commerce",
            "sameAs": "https://en.wikipedia.org/wiki/E-commerce",
          },
          {
            "@type": "Thing",
            "name": "Business Process Automation",
            "sameAs": "https://en.wikipedia.org/wiki/Business_process_automation",
          },
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Technavia Technology Core Growth Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@id": "https://technaviatechnology.com/#service-seo",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@id": "https://technaviatechnology.com/#service-web-development",
              },
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@id": "https://technaviatechnology.com/#service-ai-automations",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://technaviatechnology.com/#website",
        "url": "https://technaviatechnology.com",
        "name": "Technavia Technology",
        "description": "Digital growth partner specializing in Search Growth Partnerships (SEO, AEO & GEO), Website Development & Optimization, and AI & Workflow Automation.",
        "publisher": {
          "@id": "https://technaviatechnology.com/#organization",
        },
      },
      {
        "@type": "Service",
        "@id": "https://technaviatechnology.com/#service-seo",
        "name": "Search Growth Partnership (SEO, AEO & GEO)",
        "provider": {
          "@id": "https://technaviatechnology.com/#organization",
        },
        "description":
          "Flagship recurring monthly Search Growth Partnership combining traditional SEO, technical SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and search reporting tailored to each business.",
        "serviceType": "SEO, Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)",
        "url": "https://technaviatechnology.com/services/seo",
      },
      {
        "@type": "Service",
        "@id": "https://technaviatechnology.com/#service-web-development",
        "name": "Website Development & Optimization",
        "provider": {
          "@id": "https://technaviatechnology.com/#organization",
        },
        "description":
          "Separately scoped Website Development and Optimization: fast, mobile-usable, search-friendly websites and stores structured to explain your value clearly and turn visitors into enquiries.",
        "serviceType": "Website Development & Conversion Optimization",
        "url": "https://technaviatechnology.com/services/web-development",
      },
      {
        "@type": "Service",
        "@id": "https://technaviatechnology.com/#service-ai-automations",
        "name": "AI & Workflow Automation",
        "provider": {
          "@id": "https://technaviatechnology.com/#organization",
        },
        "description":
          "Project-scoped AI and workflow automation connecting inbound enquiries, notifications, CRM updates, and routine team processes—with optional ongoing support.",
        "serviceType": "AI & Business Workflow Automation",
        "url": "https://technaviatechnology.com/services/ai-automations",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; item: string }>;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((crumb, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": crumb.name,
      "item": crumb.item.startsWith("http")
        ? crumb.item
        : `https://technaviatechnology.com${crumb.item}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleJsonLd({
  title,
  excerpt,
  datePublished,
  dateModified,
  slug,
  coverImage,
  authorName,
  schemaType = "BlogPosting",
  isDraft = false,
}: {
  title: string;
  excerpt: string;
  datePublished: string;
  dateModified?: string;
  slug: string;
  coverImage: string;
  authorName: string;
  schemaType?: "BlogPosting" | "TechArticle" | "Article";
  isDraft?: boolean;
}) {
  if (isDraft) return null;

  const pageUrl = `https://technaviatechnology.com/blogs/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "headline": title,
    "description": excerpt,
    "datePublished": datePublished,
    ...(dateModified ? { "dateModified": dateModified } : {}),
    "url": pageUrl,
    "image": coverImage.startsWith("http")
      ? coverImage
      : `https://technaviatechnology.com${coverImage}`,
    "author": {
      "@type": "Organization",
      "name": authorName,
      "url": "https://technaviatechnology.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Technavia Technology",
      "logo": {
        "@type": "ImageObject",
        "url": "https://technaviatechnology.com/logo.png",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd({
  faqs,
  pageUrl,
}: {
  faqs: Array<{ question: string; answer: string }>;
  pageUrl?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl
      ? {
          "@id": `${pageUrl}#faqpage`,
          "url": pageUrl,
          "isPartOf": {
            "@id": "https://technaviatechnology.com/#website",
          },
          "publisher": {
            "@id": "https://technaviatechnology.com/#organization",
          },
        }
      : {}),
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1"),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
  serviceType,
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "description": description,
    "url": url,
    "serviceType": serviceType,
    "provider": {
      "@id": "https://technaviatechnology.com/#organization",
    },
    "areaServed": "Worldwide",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
