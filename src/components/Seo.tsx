import { useEffect } from "react";
import { useLang } from "@/i18n/LanguageContext";

const SITE_URL = "https://diegogarcia-dev.com.ar";
const EN_URL = `${SITE_URL}/`;
const ES_URL = `${SITE_URL}/es`;

type SeoProps = {
  title?: string;
  description?: string;
  canonical?: string;
  noIndex?: boolean;
  includeAlternates?: boolean;
  enPath?: string;
  esPath?: string;
  ogType?: "website" | "article";
};

const setMeta = (attribute: "name" | "property", key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

const setLink = (rel: string, href: string, hreflang?: string) => {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    if (hreflang) element.hreflang = hreflang;
    document.head.appendChild(element);
  }
  element.href = href;
};

export const Seo = ({
  title,
  description,
  canonical,
  noIndex = false,
  includeAlternates = true,
  enPath = "/",
  esPath = "/es",
  ogType = "website",
}: SeoProps) => {
  const { lang, t } = useLang();
  const isSpanish = lang === "es";
  const metaTitle = title ?? t.meta.title;
  const metaDescription = description ?? t.meta.description;
  const canonicalUrl = canonical ?? (isSpanish ? ES_URL : EN_URL);
  const locale = isSpanish ? "es_AR" : "en_US";
  const alternateLocale = isSpanish ? "en_US" : "es_AR";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = metaTitle;

    setMeta("name", "description", metaDescription);
    setMeta("name", "robots", noIndex ? "noindex" : "index, follow, max-image-preview:large");
    setLink("canonical", canonicalUrl);

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((element) => element.remove());
    if (includeAlternates) {
      setLink("alternate", `${SITE_URL}${enPath}`, "en");
      setLink("alternate", `${SITE_URL}${esPath}`, "es");
      setLink("alternate", `${SITE_URL}${enPath}`, "x-default");
    }

    setMeta("property", "og:type", ogType);
    setMeta("property", "og:site_name", "Diego Jose Garcia");
    setMeta("property", "og:title", metaTitle);
    setMeta("property", "og:description", metaDescription);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:locale", locale);
    setMeta("property", "og:locale:alternate", alternateLocale);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", metaTitle);
    setMeta("name", "twitter:description", metaDescription);
  }, [lang, metaTitle, metaDescription, canonicalUrl, noIndex, includeAlternates, locale, alternateLocale, enPath, esPath, ogType]);

  return null;
};
