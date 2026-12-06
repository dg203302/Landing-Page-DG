import { Navigation } from "@/components/Navigation";
import { Seo } from "@/components/Seo";
import { BackgroundBubbles } from "@/components/BackgroundBubbles";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { ArticlesPreview } from "@/components/sections/ArticlesPreview";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <Seo />
      <BackgroundBubbles />
      <div className="relative z-10">
        <Navigation />
        <ScrollProgress />
        <main>
          <Hero />
          <Experience />
          <Education />
          <Services />
          <Projects />
          <ArticlesPreview />
          <Contact />
        </main>
      </div>
    </div>
  );
};

export default Index;
