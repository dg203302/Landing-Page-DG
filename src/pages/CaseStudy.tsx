import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Languages, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { Lightbox } from "@/components/Lightbox";
import { ProjectVideo } from "@/components/ProjectVideo";
import { BackgroundBubbles } from "@/components/BackgroundBubbles";
import { useLang } from "@/i18n/LanguageContext";
import { caseStudyCopy, caseStudyPath, caseStudySlugs, getCaseStudy, SITE_URL } from "@/data/caseStudies";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams();
  const { lang, other, otherPath, t } = useLang();
  const study = getCaseStudy(slug, lang);
  const copy = caseStudyCopy[lang];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setActive(0);
    setZoom(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!study) return <NotFound />;
  const { project } = study;
  const home = lang === "es" ? "/es" : "/";
  const url = `${SITE_URL}${caseStudyPath(study.slug, lang)}`;
  const alt = (i: number) => `${project.name} — ${copy.gallery} (${i + 1}/${project.gallery.length})`;
  const structuredData = [{
    "@context": "https://schema.org", "@type": "Article", headline: study.title,
    description: study.summary, inLanguage: lang, url, mainEntityOfPage: url,
    author: { "@type": "Person", name: "Diego José García", url: `${SITE_URL}${home}` },
    about: { "@type": "SoftwareApplication", name: project.name, applicationCategory: "WebApplication" },
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}${home}` },
      { "@type": "ListItem", position: 2, name: project.name, item: url },
    ],
  }];
  const control = "rounded-none border-foreground/25 bg-background/70 text-foreground hover:bg-foreground/10 hover:text-foreground";

  return (
    <div className="relative min-h-screen">
      <Seo title={study.title} description={study.summary} canonical={url} structuredData={structuredData} />
      <BackgroundBubbles />
      <div className="relative z-10">
        <header className="border-b border-foreground/20 bg-background/80 backdrop-blur-xl">
          <nav className="container flex items-center justify-between gap-4 py-5" aria-label={copy.back}>
            <Button variant="outline" className={control} asChild>
              <Link to={`${home}#proyectos`}><ArrowLeft />{copy.back}</Link>
            </Button>
            <Link to={home} className="hidden sm:block font-editorial text-xl uppercase">Diego <span className="text-brand">García</span></Link>
            <Button variant="outline" className={control} asChild>
              <Link to={otherPath} lang={other} aria-label={other === "es" ? "Leer en español" : "Read in English"}><Languages />{other.toUpperCase()}</Link>
            </Button>
          </nav>
        </header>
        <main className="container pb-20 md:pb-32">
          <article>
            <div className="pt-12 md:pt-20 pb-10 md:pb-14 border-b border-foreground/20">
              <p className="text-brand text-xs uppercase mb-6">{copy.label} / {study.personal ? copy.personal : copy.team}</p>
              <div className="flex items-center justify-between gap-6">
                <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl uppercase leading-none break-words">{project.name}</h1>
                {project.logo && <img src={project.logo} alt={`${project.name} logo`} width={72} height={72} className="hidden sm:block w-20 h-20 shrink-0 object-contain" />}
              </div>
              <p className="mt-6 text-base md:text-xl leading-relaxed max-w-3xl text-foreground/75">{project.description}</p>
              <dl className="mt-8 grid sm:grid-cols-2 gap-6 max-w-4xl">
                <div><dt className="text-xs uppercase text-brand mb-2">{copy.role}</dt><dd className="text-sm leading-relaxed">{project.myRole}</dd></div>
                <div><dt className="text-xs uppercase text-brand mb-2">{copy.context}</dt><dd className="text-sm leading-relaxed">{study.personal ? copy.personal : copy.team}</dd></div>
              </dl>
            </div>

            {project.video && (
              <div className="pt-10 md:pt-14">
                <ProjectVideo key={project.video.src} src={project.video.src} poster={project.video.poster}
                  presentationLabel={t.common.presentation}
                  label={`${project.name} — ${t.common.presentation.toLowerCase()}`}
                  playLabel={`${t.common.playTrailer} — ${project.name}`} />
              </div>
            )}

            <section className="py-10 md:py-14 border-b border-foreground/20" aria-labelledby="product-gallery">
              <div className="flex justify-between items-end gap-4 mb-5"><h2 id="product-gallery" className="font-editorial text-2xl uppercase">{copy.gallery}</h2><span className="text-sm text-foreground/55 whitespace-nowrap shrink-0">{active + 1} / {project.gallery.length}</span></div>
              <div className="relative bg-surface border border-foreground/15 flex justify-center min-h-40">
                <img src={project.gallery[active]} alt={alt(active)} className="max-w-full max-h-[70vh] w-auto object-contain" />
                <Button variant="outline" size="icon" onClick={() => setZoom(true)} aria-label={copy.open} className={`absolute bottom-3 right-3 ${control}`}><Maximize2 /></Button>
              </div>
              <div className="flex gap-2 overflow-x-auto py-3">
                {project.gallery.map((src, i) => (
                  <Button key={src} variant="outline" onClick={() => setActive(i)} aria-label={alt(i)} aria-current={active === i} className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 p-1 rounded-none bg-surface hover:bg-surface-elevated ${active === i ? "border-brand" : "border-foreground/20"}`}>
                    <img src={src} alt="" loading="lazy" className="w-full h-full object-contain" />
                  </Button>
                ))}
              </div>
            </section>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20 py-12 md:py-16 border-b border-foreground/20">
              <h2 className="font-editorial text-3xl uppercase"><span className="text-brand text-sm block mb-4">01</span>{copy.overview}</h2>
              <p className="text-base md:text-lg leading-relaxed text-foreground/75">{study.challenge}</p>
            </div>
            <section className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20 py-12 md:py-16 border-b border-foreground/20">
              <h2 className="font-editorial text-3xl uppercase"><span className="text-brand text-sm block mb-4">02</span>{copy.contribution}</h2>
              <ol className="space-y-5">{study.contributions.map((text, i) => <li key={text} className="flex gap-5 border-b border-foreground/10 pb-5"><span className="text-brand font-editorial text-2xl">0{i + 1}</span><p className="leading-relaxed text-foreground/80">{text}</p></li>)}</ol>
            </section>
            <section className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20 py-12 md:py-16 border-b border-foreground/20">
              <h2 className="font-editorial text-3xl uppercase"><span className="text-brand text-sm block mb-4">03</span>{copy.solution}</h2>
              <div className="space-y-8">{project.features.map((feature) => <div key={feature.title}><h3 className="font-editorial text-xl uppercase mb-2">{feature.title}</h3><p className="text-foreground/75 leading-relaxed">{feature.text}</p></div>)}
                <div><h3 className="text-xs uppercase text-brand mb-3">{copy.technologies}</h3><ul className="flex flex-wrap gap-2">{project.stack.map((tech) => <li key={tech} className="border border-foreground/25 px-3 py-2 text-xs">{tech}</li>)}</ul></div>
              </div>
            </section>
            <section className="py-12 md:py-16 border-b border-foreground/20">
              <h2 className="font-editorial text-3xl uppercase mb-8"><span className="text-brand text-sm block mb-4">04</span>{copy.results}</h2>
              {study.metrics.length > 0 && <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-10">{study.metrics.map((metric) => <div key={metric.label}><dd className="font-editorial text-5xl text-brand mb-2">{metric.value}</dd><dt className="text-sm text-foreground/70">{metric.label}</dt></div>)}</dl>}
              <p className="max-w-3xl leading-relaxed text-foreground/80 mb-8">{study.outcome}</p>
              <div className="border-l-2 border-brand pl-5 max-w-3xl"><h3 className="text-xs uppercase text-brand mb-3">{copy.evidence}</h3><p className="text-sm leading-relaxed text-foreground/60">{study.evidence}</p></div>
              <h3 className="font-editorial text-xl uppercase mt-10 mb-4">{copy.sources}</h3>
              <div className="flex flex-wrap gap-3">{project.links.map((link) => <Button key={link.url} variant="outline" className={link.primary ? "rounded-none bg-brand text-brand-foreground border-brand hover:bg-brand/90 hover:text-brand-foreground" : control} asChild><a href={link.url} target="_blank" rel="noopener noreferrer"><link.icon />{link.label}</a></Button>)}</div>
            </section>
          </article>
          <aside className="pt-12"><h2 className="font-editorial text-2xl uppercase mb-6">{copy.next}</h2><div className="grid sm:grid-cols-2 gap-4">{caseStudySlugs.filter((item) => item !== study.slug).map((item) => <Button key={item} variant="outline" className={`h-auto justify-between py-5 ${control}`} asChild><Link to={caseStudyPath(item, lang)}>{getCaseStudy(item, lang)?.project.name}<ArrowRight /></Link></Button>)}</div></aside>
          <footer className="mt-16 text-sm text-foreground/55">Diego José García</footer>
        </main>
      </div>
      {zoom && <Lightbox images={project.gallery} index={active} alt={alt} onChange={setActive} onClose={() => setZoom(false)} />}
    </div>
  );
}
