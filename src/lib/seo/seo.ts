// Central SEO & GEO configuration
// All site-wide SEO values live here for consistency.
// Identity data sourced from Dr. Ghadamgahi's visit card.

import { clinicSchedule, dayNames } from "@/lib/clinic-schedule";

const configuredSiteUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "");
const siteUrl = configuredSiteUrl && !/yourdomain\.com/i.test(configuredSiteUrl)
  ? configuredSiteUrl
  : "https://drparighadamgahi.ir";

export const siteConfig = {
  name: "دکتر پری قدمگاهی ",
  shortName: "دکتر پری قدمگاهی",
  // Page <title> strings per locale (used in metadata templates)
  title: {
    fa: "دکتر پری قدمگاهی | متخصص رادیوتراپی و آنکولوژی",
    en: "Dr. Pari Ghadamgahi | Radiotherapy & Oncology Specialist",
  },
  description: {
    fa: "وب‌سایت دکتر پری قدمگاهی، متخصص رادیوتراپی و آنکولوژی — پرتودرمانی با تمرکز بر نوروانکولوژی و تومورهای سیستم عصبی مرکزی (CNS). رزرو مشاوره، پرسش در انجمن گفتگو و آشنایی با گزینه‌های درمانی.",
    en: "The website of Dr. Pari Ghadamgahi, specialist in radiotherapy and oncology — radiotherapy with a focus on neuro-oncology and tumours of the central nervous system (CNS). Book a consultation, ask questions in the forum, and learn about treatment options.",
  },
  url: siteUrl,
  locale: "fa_IR",
  alternateLocale: "en_US",
  defaultOgImage: "/images/og-default.jpg",
  twitterHandle: "@radiotherapyclinic",
  phone: "021-88870965",
  phoneHref: "tel:02188870965",
  mobile: "09355990459",
  mobileHref: "tel:+989355990459",
  email: "dr.pghadamgahi@gmail.com",
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
    "Day Medical Tower, Valiasr St., Tehran, Iran"
  )}&z=15&output=embed`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Day Medical Tower, Valiasr St., Tehran, Iran"
  )}`,
  address: {
    street: "Day Medical Tower",
    streetExtra: "Valiasr Street, Floor 10, Unit C",
    city: "Tehran",
    country: "IR",
    postalCode: "",
  },
  geo: {
    latitude: 35.6892,
    longitude: 51.389,
  },
  hours: clinicSchedule.weekdays.map(day => ({ day: dayNames.en[day], opens: clinicSchedule.opens, closes: clinicSchedule.closes })),
  socials: {
    instagram: "https://www.instagram.com/dr.parighadamgahi/",
    linkedin: "https://linkedin.com/company/radiotherapyclinic",
    googleBusiness: "https://g.page/radiotherapyclinic",
    /* telegram: "https://t.me/radiotherapyclinic", — disabled until client provides correct info */
    /* whatsapp: "https://wa.me/989124599949", — disabled until client provides correct info */
  },
  keywords: [
    "دکتر پری قدمگاهی",
    "متخصص رادیوتراپی و آنکولوژی",
    "رادیوتراپی و آنکولوژی",
    "رادیوتراپی",
    "آنکولوژی",
    "تخصصی و دلسوزانه",
    "رادیوتراپی و فانک‌گیری",
    "radiotherapy",
    "radiation oncology",
    "radiosurgery",
    "cancer treatment",
    "brain tumor radiation",
    "head and neck cancer",
    "breast cancer radiotherapy",
    "prostate cancer radiation",
  ],
} as const;


/**
 * Per-path hreflang alternates following the middleware's path-based
 * locale routing (Persian /en prefix). Used by the sitemap and page
 * metadata so every language version self-lists its counterpart.
 */
export function localizedAlternates(path: string) {
  const faUrl = `${siteConfig.url}/fa${path === "/" ? "" : path}`;
  const enUrl = `${siteConfig.url}/en${path === "/" ? "" : path}`;
  return {
    canonical: faUrl,
    languages: {
      "fa-IR": faUrl,
      "en-US": enUrl,
      "x-default": faUrl,
    },
  };
}
export type SiteConfig = typeof siteConfig;