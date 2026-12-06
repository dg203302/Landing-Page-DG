export type ArticleText = { title: string; description: string; sections: { heading: string; paragraphs: string[] }[] };
export type ArticleContent = { en: ArticleText; es: ArticleText };
export function weekKey(date: Date): string {
  const local = new Date(date.getTime() - 3 * 60 * 60 * 1000);
  local.setUTCDate(local.getUTCDate() - (local.getUTCDay() + 6) % 7);
  return local.toISOString().slice(0, 10);
}
export function parseArticle(value: unknown): ArticleContent {
  if (!value || typeof value !== "object") throw new Error("Invalid article");
  const result: Partial<ArticleContent> = {};
  for (const lang of ["en", "es"] as const) {
    const text = Reflect.get(value, lang);
    if (!text || typeof text !== "object" || typeof text.title !== "string" || text.title.length < 10 || text.title.length > 160 || typeof text.description !== "string" || text.description.length < 20 || text.description.length > 300 || !Array.isArray(text.sections) || text.sections.length < 3 || text.sections.length > 8) throw new Error("Invalid article content");
    const sections = text.sections.map((section: unknown) => {
      if (!section || typeof section !== "object") throw new Error("Invalid section");
      const heading = Reflect.get(section, "heading"), paragraphs = Reflect.get(section, "paragraphs");
      if (typeof heading !== "string" || heading.length < 3 || heading.length > 140 || !Array.isArray(paragraphs) || paragraphs.length < 1 || paragraphs.length > 5 || paragraphs.some((p: unknown) => typeof p !== "string" || p.length < 20 || p.length > 3000)) throw new Error("Invalid section");
      return { heading, paragraphs: paragraphs as string[] };
    });
    result[lang] = { title: text.title, description: text.description, sections };
  }
  if (!result.en || !result.es) throw new Error("Both languages are required");
  return { en: result.en, es: result.es };
}
const textSchema = { type: "object", additionalProperties: false, required: ["title", "description", "sections"], properties: {
  title: { type: "string" }, description: { type: "string" }, sections: { type: "array", items: { type: "object", additionalProperties: false, required: ["heading", "paragraphs"], properties: { heading: { type: "string" }, paragraphs: { type: "array", items: { type: "string" } } } } }
} };
export const articleSchema = { type: "object", additionalProperties: false, required: ["en", "es"], properties: { en: textSchema, es: textSchema } };
export const editorialSchedule = "0 12 * * 1";