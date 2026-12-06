import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowUpRight, Languages, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { useLang } from "@/i18n/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { ARTICLE_ORIGIN, parseArticle } from "@/lib/articles";

export default function Articles() {
  const { lang, switchLang, t } = useLang(); const es = lang === "es"; const { slug } = useParams(); const navigate = useNavigate();
  const base = es ? "/es/articles" : "/articles"; const home = es ? "/es" : "/";
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ["articles", slug], queryFn: async () => {
    let query = supabase.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false });
    if (slug) query = query.eq("slug", slug);
    const { data, error } = await query; if (error) throw error; return data;
  } });
  useEffect(() => {
    const complete = () => { if (sessionStorage.getItem("editor-return") === "yes") { sessionStorage.removeItem("editor-return"); navigate(`${base}/editor`); } };
    supabase.auth.getSession().then(({ data }) => { if (data.session) complete(); });
    const { data } = supabase.auth.onAuthStateChange((event) => { if (event === "SIGNED_IN") complete(); });
    return () => data.subscription.unsubscribe();
  }, [base, navigate]);
  const row = slug ? data?.[0] : undefined; const text = row ? parseArticle(row.content)[lang] : undefined;
  const project = row ? [...t.projects.items, ...t.projects.teamItems].find(p => p.name === row.project) : undefined;
  useEffect(() => {
    if (!row || !text) return;
    const script = document.createElement("script"); script.type = "application/ld+json";
    script.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: text.title, description: text.description, inLanguage: lang, author: { "@type": "Person", name: "Diego Jose Garcia", url: ARTICLE_ORIGIN }, datePublished: row.published_at, mainEntityOfPage: `${ARTICLE_ORIGIN}${base}/${row.slug}` });
    document.head.appendChild(script); return () => script.remove();
  }, [row, text?.title, lang, base]);
  const enPath = `/articles${slug ? `/${slug}` : ""}`, esPath = `/es${enPath}`;
  return <div className="min-h-screen bg-background text-foreground pb-20">
    <Seo title={text ? `${text.title} | Diego García` : es ? "Artículos de desarrollo web | Diego García" : "Web development articles | Diego García"} description={text?.description ?? (es ? "Proyectos, decisiones técnicas y experiencia de Diego García como desarrollador backend y full stack." : "Projects, technical decisions and experience from Diego García, backend and full stack developer.")} canonical={`${ARTICLE_ORIGIN}${es ? esPath : enPath}`} enPath={enPath} esPath={esPath} ogType={text ? "article" : "website"} noIndex={Boolean(slug && !isLoading && !row)} />
    <header className="container py-6 border-b border-foreground/15 flex items-center justify-between gap-2"><Button variant="ghost" asChild><Link to={slug ? base : home}><ArrowLeft />{slug ? (es ? "Artículos" : "Articles") : "Portfolio"}</Link></Button><div className="flex gap-2"><Button variant="ghost" asChild title={es ? "Revisión editorial" : "Editorial review"}><Link to={`${base}/editor`}><PenLine /><span className="hidden sm:inline">{es ? "Editorial" : "Editorial"}</span></Link></Button><Button variant="ghost" onClick={switchLang} aria-label={es ? "Read in English" : "Leer en español"}><Languages />{es ? "EN" : "ES"}</Button></div></header>
    <main className="container pt-16 md:pt-24 max-w-5xl">
      {isLoading && <p role="status" className="text-foreground/60">{es ? "Cargando artículos…" : "Loading articles…"}</p>}
      {error && <div role="alert"><p>{es ? "No se pudieron cargar los artículos." : "Articles could not be loaded."}</p><Button variant="ghost" onClick={() => refetch()}>{es ? "Reintentar" : "Retry"}</Button></div>}
      {!isLoading && !error && !text && <><p className="text-brand uppercase text-xs mb-5">{es ? "Notas de desarrollo" : "Development journal"}</p><h1 className="font-display text-5xl md:text-7xl mb-12">{slug ? (es ? "Artículo no encontrado" : "Article not found") : (es ? "Proyectos y experiencia" : "Projects & experience")}</h1>{!data?.length && <p className="text-foreground/60">{es ? "Todavía no hay artículos publicados." : "No articles published yet."}</p>}{!slug && data?.map(row => { const item = parseArticle(row.content)[lang]; return <article key={row.id} className="border-t border-foreground/15 py-8"><p className="text-brand text-sm mb-3">{row.project} · {new Date(row.published_at ?? row.created_at).toLocaleDateString(es ? "es-AR" : "en-US")}</p><Button asChild variant="link" className="h-auto p-0 text-foreground whitespace-normal text-left justify-start"><Link to={`${base}/${row.slug}`}><h2 className="text-3xl font-display">{item.title}</h2><ArrowUpRight /></Link></Button><p className="mt-4 text-foreground/65">{item.description}</p></article>; })}</>}
      {row && text && <article><p className="text-brand text-sm mb-5">{row.project} · {new Date(row.published_at ?? row.created_at).toLocaleDateString(es ? "es-AR" : "en-US")}</p><h1 className="font-display text-4xl md:text-6xl leading-tight break-words">{text.title}</h1><p className="text-xl text-foreground/70 my-8">{text.description}</p><p className="text-sm text-foreground/50 mb-10">Diego Jose Garcia</p>{project?.gallery[0] && <img src={project.gallery[0]} alt={`${row.project} — ${es ? "captura del proyecto" : "project screenshot"}`} className="w-full max-h-[520px] object-contain mb-12" />}{text.sections.map((section, i) => <section key={i} className="mb-10"><h2 className="font-display text-2xl md:text-3xl mb-5">{section.heading}</h2>{section.paragraphs.map((p, j) => <p key={j} className="text-foreground/80 text-lg leading-relaxed mb-5 whitespace-pre-wrap break-words">{p}</p>)}</section>)}<footer className="border-t border-foreground/15 pt-8 flex flex-wrap gap-4"><Button variant="outline" asChild><Link to={`${home}#proyectos`}>{es ? "Explorar mis proyectos" : "Explore my projects"}<ArrowUpRight /></Link></Button><Button variant="ghost" asChild><Link to={`${home}#contacto`}>{es ? "Contactar a Diego" : "Contact Diego"}<ArrowUpRight /></Link></Button></footer></article>}
    </main>
  </div>;
}