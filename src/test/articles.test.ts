import { describe, expect, it } from "vitest";
import { weekKey, parseArticle, editorialSchedule } from "../../supabase/functions/_shared/articles";
describe("weekly editorial rules", () => {
  it("schedules one run each Monday at 09:00 Argentina", () => expect(editorialSchedule).toBe("0 12 * * 1"));
  it("deduplicates within the same Argentine week", () => {
    expect(weekKey(new Date("2026-12-07T02:59:59Z"))).toBe("2026-11-30");
    expect(weekKey(new Date("2026-12-07T03:00:00Z"))).toBe("2026-12-07");
    expect(weekKey(new Date("2026-12-13T15:00:00Z"))).toBe("2026-12-07");
  });
  it("requires both English and Spanish before saving", () => {
    const text = { title: "A real project case study", description: "A description grounded in the actual portfolio.", sections: Array.from({ length: 3 }, (_, i) => ({ heading: `Section ${i}`, paragraphs: ["A complete paragraph with verified project details."] })) };
    expect(() => parseArticle({ en: text })).toThrow();
    expect(parseArticle({ en: text, es: text }).es.title).toBe(text.title);
  });
});