import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LanguageContext";
import { parseArticle } from "@/lib/articles";
export const ArticlesPreview = () => {
  const { lang } = useLang(); const es = lang === "es"; const path = es ? "/es/articles" : "/articles";
  const { data } = useQuery({ queryKey: ["published-articles-preview"], queryFn: async () => {
    const { data, error } = await supabase.from("articles").select("slug,content,project").eq("status", "published").order("published_at", { ascending: false }).limit(3);
    if (error) throw error; return data;
  } });
  return <section id="articulos" className="container py-16 border-t border-foreground/15">
    <div className="flex flex-wrap justify-between items-end gap-6 mb-10"><div><p className="text-brand text-xs uppercase mb-3">{es ? "Notas de desarrollo" : "Development journal"}</p><h2 className="font-display text-4xl md:text-5xl">{es ? "Artículos" : "Articles"}</h2></div><Button asChild variant="ghost" className="text-brand"><Link to={path}>{es ? "Ver artículos" : "Read articles"}<ArrowUpRight /></Link></Button></div>
    {data?.map(row => { const article = parseArticle(row.content)[lang]; return <Link key={row.slug} to={`${path}/${row.slug}`} className="block py-6 border-t border-foreground/15 group"><p className="text-brand text-xs mb-2">{row.project}</p><h3 className="font-display text-2xl group-hover:text-brand">{article.title}</h3><p className="text-foreground/60 mt-3 max-w-3xl">{article.description}</p></Link>; })}
  </section>;
};