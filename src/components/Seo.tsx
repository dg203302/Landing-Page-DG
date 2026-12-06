import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";

const SITE_URL = "https://diegogarcia-dev.com.ar";

type SeoProps = {
  title?: string;
  description?: string;
  canonical?: string;
  noIndex?: boolean;
  includeAlternates?: boolean;
  structuredData?: Record<string, unknown>[];
};

export const Seo = ({ title, description, canonical, noIndex = false, includeAlternates = true, structuredData = [] }: SeoProps) => {
  const { lang, t, otherPath } = useLang();
  const { pathname } = useLocation();
  const metaTitle = title ?? t.meta.title;
  const metaDescription = description ?? t.meta.description;
  const canonicalUrl = canonical ?? `${SITE_URL}${pathname}`;
  const enUrl = lang === "en" ? canonicalUrl : `${SITE_URL}${otherPath}`;
  const esUrl = lang === "es" ? canonicalUrl : `${SITE_URL}${otherPath}`;

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={noIndex ? "noindex" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={canonicalUrl} />
      {includeAlternates && [
        <link key="en" rel="alternate" hrefLang="en" href={enUrl} />,
        <link key="es" rel="alternate" hrefLang="es" href={esUrl} />,
        <link key="default" rel="alternate" hrefLang="x-default" href={enUrl} />,
      ]}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Diego Jose Garcia" />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content={lang === "es" ? "es_AR" : "en_US"} />
      <meta property="og:locale:alternate" content={lang === "es" ? "en_US" : "es_AR"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {structuredData.map((data, index) => (
        <script key={index} type="application/ld+json">{JSON.stringify(data).replace(/</g, "\\u003c")}</script>
      ))}
    </Helmet>
  );
};
