import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "get_conversation_messages",
  title: "读取对话消息",
  description: "Read the messages of one of the signed-in user's conversations. Use list_conversations first to get an id.",
  inputSchema: {
    conversation_id: z.string().describe("Conversation id from list_conversations."),
    limit: z.number().int().optional().describe("Max messages to return, default 50."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ conversation_id, limit }, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const take = Math.min(Math.max(limit ?? 50, 1), 200);
    const { data, error } = await supabaseForUser(ctx)
      .from("chat_messages")
      .select("id, role, content, created_at")
      .eq("conversation_id", conversation_id)
      .order("created_at", { ascending: true })
      .limit(take);
    return error ? errorResult(error.message) : jsonResult(data ?? []);
  },
});
