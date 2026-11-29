import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n/config";
import LiveBlogPost from "@/components/blog/LiveBlogPost";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // The PHP pretty-URL handler (api/post.php) swaps placeholder values in
  // this shell's <head> for each post's real SEO data. These placeholders
  // must exist as EXISTING elements so set_attr() can target them — React
  // hydration requires the served head to stay structurally identical to the
  // client tree, so we never add/remove head nodes in PHP.
  const ogLocale = locale === "fa" ? "fa_IR" : "en_US";
  const defaultOgImage = "/images/og-default.jpg";
  const siteTitle = locale === "fa" ? "مقاله" : "Article";
  // Non-empty placeholders so Next.js renders the <meta> tags — PHP's
  // set_attr() swaps these placeholder values for each post's real SEO data.
  // Empty strings/arrays would be omitted by Next.js, leaving no element
  // for PHP to target (React hydration forbids adding head nodes).
  return {
    title: siteTitle,
    description: siteTitle,
    keywords: [siteTitle],
    robots: { index: true, follow: true },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: siteTitle,
      description: siteTitle,
      type: "article",
      url: "/",
      locale: ogLocale,
      images: [{ url: defaultOgImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteTitle,
      images: [defaultOgImage],
    },
  };
}

export default async function LiveBlogPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LiveBlogPost locale={locale} />;
}