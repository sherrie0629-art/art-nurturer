import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "list_assessment_results",
  title: "查看测评结果",
  description: "List the signed-in user's psychology / destiny assessment results (MBTI, enneagram, zodiac, emotion, etc.).",
  inputSchema: {
    assessment_type: z.string().optional().describe("Optional filter, e.g. mbti, enneagram, zodiac, emotion."),
    limit: z.number().int().optional().describe("Max rows to return, default 10."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ assessment_type, limit }, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const take = Math.min(Math.max(limit ?? 10, 1), 50);
    let query = supabaseForUser(ctx)
      .from("assessment_results")
      .select("id, assessment_type, result_data, created_at")
      .order("created_at", { ascending: false })
      .limit(take);
    if (assessment_type) query = query.eq("assessment_type", assessment_type);
    const { data, error } = await query;
    return error ? errorResult(error.message) : jsonResult(data ?? []);
  },
});
