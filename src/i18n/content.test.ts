import { describe, expect, it } from "vitest";
import { content, type Lang } from "./content";

const project = (lang: Lang, name: string) =>
  content[lang].projects.items.find((item) => item.name === name);

describe("presentation trailers", () => {
  it("gives TrAIner, HabitX and Post Credits a video and a poster in both languages", () => {
    for (const lang of ["en", "es"] as Lang[]) {
      for (const name of ["TrAIner", "HabitX", "Post Credits"]) {
        const video = project(lang, name)?.video;
        expect(video?.src, `${lang}/${name} src`).toMatch(/^\/__l5e\/assets-v1\/.+\.mp4$/);
        expect(video?.poster, `${lang}/${name} poster`).toMatch(/^\/__l5e\/assets-v1\/.+\.webp$/);
      }
    }
  });

  it("points each language at its own trailer", () => {
    for (const name of ["TrAIner", "HabitX", "Post Credits"]) {
      const en = project("en", name)?.video?.src;
      const es = project("es", name)?.video?.src;
      expect(en).toBeTruthy();
      expect(es).toBeTruthy();
      expect(en).not.toBe(es);
    }
  });

  it("leaves every other project without a trailer", () => {
    for (const lang of ["en", "es"] as Lang[]) {
      for (const item of content[lang].projects.items) {
        if (item.name === "TrAIner" || item.name === "HabitX" || item.name === "Post Credits") continue;
        expect(item.video, `${lang}/${item.name}`).toBeUndefined();
      }
    }
  });
});
