import { render, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Seo } from "./Seo";

const EN_URL = "https://diegogarcia-dev.com.ar/";
const ES_URL = "https://diegogarcia-dev.com.ar/es";

const renderSeo = (route: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[route]}>
        <LanguageProvider>
          <Seo />
        </LanguageProvider>
      </MemoryRouter>
    </HelmetProvider>,
  );

const getAlternate = (hreflang: string) =>
  document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);

describe("multilingual SEO URLs", () => {
  it("uses the English canonical and reciprocal alternates on /", async () => {
    renderSeo("/");

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("en");
      expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
      expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", EN_URL);
      expect(getAlternate("en")).toHaveAttribute("href", EN_URL);
      expect(getAlternate("es")).toHaveAttribute("href", ES_URL);
      expect(getAlternate("x-default")).toHaveAttribute("href", EN_URL);
    });
  });

  it("uses the Spanish canonical and reciprocal alternates on /es", async () => {
    renderSeo("/es");

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("es");
      expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
      expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", ES_URL);
      expect(getAlternate("en")).toHaveAttribute("href", EN_URL);
      expect(getAlternate("es")).toHaveAttribute("href", ES_URL);
      expect(getAlternate("x-default")).toHaveAttribute("href", EN_URL);
    });
  });

  it.each(["el-lote", "trainer", "zondamov"])("pairs canonical and hreflang for the %s case study", async (slug) => {
    renderSeo(`/es/projects/${slug}`);
    await waitFor(() => {
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", `https://diegogarcia-dev.com.ar/es/projects/${slug}`);
      expect(getAlternate("en")).toHaveAttribute("href", `https://diegogarcia-dev.com.ar/projects/${slug}`);
      expect(getAlternate("es")).toHaveAttribute("href", `https://diegogarcia-dev.com.ar/es/projects/${slug}`);
      expect(getAlternate("x-default")).toHaveAttribute("href", `https://diegogarcia-dev.com.ar/projects/${slug}`);
    });
  });
});
