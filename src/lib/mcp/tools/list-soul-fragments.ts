import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "list_soul_fragments",
  title: "查看灵魂碎片",
  description: "List the signed-in user's collected soul fragments (name, description, source agent).",
  inputSchema: { limit: z.number().int().optional().describe("Max rows to return, default 20.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    const { data, error } = await supabaseForUser(ctx)
      .from("soul_fragments")
      .select("id, name, description, icon, color, source_type, source_agent, created_at")
      .order("created_at", { ascending: false })
      .limit(take);
    return error ? errorResult(error.message) : jsonResult(data ?? []);
  },
});
