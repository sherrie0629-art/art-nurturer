import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "list_conversations",
  title: "查看对话列表",
  description: "List the signed-in user's chat conversations with AI characters, newest first.",
  inputSchema: {
    agent_id: z.string().optional().describe("Optional character id filter."),
    limit: z.number().int().optional().describe("Max rows to return, default 20."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ agent_id, limit }, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    let query = supabaseForUser(ctx)
      .from("conversations")
      .select("id, agent_id, title, created_at, updated_at")
      .order("updated_at", { ascending: false })
      .limit(take);
    if (agent_id) query = query.eq("agent_id", agent_id);
    const { data, error } = await query;
    return error ? errorResult(error.message) : jsonResult(data ?? []);
  },
});
