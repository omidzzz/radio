import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

/* ─────────────────────────────────────────────
   AiDisclosure — concise bilingual note that AI
   assisted the research and edit of an article.
   ───────────────────────────────────────────── */
interface AiDisclosureProps {
  locale: Locale;
  className?: string;
}

export default function AiDisclosure({ locale, className }: AiDisclosureProps) {
  const dict = getDictionary(locale);
  return (
    <p className={["ai-disclosure", className].filter(Boolean).join(" ")}>
      <span aria-hidden="true" className="shrink-0 flex items-center">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-gold">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21l-5-4.87L2 9.27l6.91-1.01L12 2z" />
        </svg>
      </span>
      {dict.article.aiDisclosure}
    </p>
  );
}
