import { describe, expect, it } from "vitest";
import { caseStudyPath, getCaseStudy, projectCaseStudySlug } from "./caseStudies";

const lote = getCaseStudy("el-lote", "en");
describe("case study evidence", () => {
  it("reports 112 active customers for El Lote", () => expect(lote?.metrics[0].value).toBe("112"));
  it("reports 84 Google Play downloads for El Lote", () => expect(lote?.metrics[1].value).toBe("84"));
  it("reports 29 acquisitions for the supplied 30-day window", () => expect(lote?.metrics[2].value).toBe("29"));
  it("reports a 4.0-star Google Play rating", () => expect(lote?.metrics[3].value).toBe("4.0 ★"));
  it("does not invent numerical results for TrAIner or ZondaMov", () => {
    expect(getCaseStudy("trainer", "en")?.metrics).toEqual([]);
    expect(getCaseStudy("zondamov", "es")?.metrics).toEqual([]);
  });
  it("identifies TrAIner as personal and El Lote and ZondaMov as team projects", () => {
    expect(getCaseStudy("trainer", "en")?.personal).toBe(true);
    expect(getCaseStudy("el-lote", "es")?.personal).toBe(false);
    expect(getCaseStudy("zondamov", "en")?.personal).toBe(false);
  });
});
describe("case study routing", () => {
  it("pairs language routes with the same slug", () => {
    expect(caseStudyPath("trainer", "en")).toBe("/projects/trainer");
    expect(caseStudyPath("trainer", "es")).toBe("/es/projects/trainer");
    expect(projectCaseStudySlug("Clientes El Lote")).toBe("el-lote");
  });
  it("rejects unknown projects instead of showing another case", () => expect(getCaseStudy("unknown", "es")).toBeUndefined());
});
