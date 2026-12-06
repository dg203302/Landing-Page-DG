import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
export { parseArticle } from "../../supabase/functions/_shared/articles";
export type { ArticleContent, ArticleText } from "../../supabase/functions/_shared/articles";
export const articleAction = async (body: Record<string, unknown>) => {
  const { data, error } = await supabase.functions.invoke("weekly-article", { body });
  if (error) {
    const details = error instanceof FunctionsHttpError ? await error.context.text() : error.message;
    console.error("Article operation failed:", details);
    throw new Error(details);
  }
  return data;
};
export const ARTICLE_ORIGIN = "https://diegogarcia-dev.com.ar";