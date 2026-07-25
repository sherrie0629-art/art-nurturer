import { defineTool } from "@lovable.dev/mcp-js";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "get_latest_fortune_stick",
  title: "查看最近求签",
  description: "Get the signed-in user's most recent daily fortune stick draw with its poem and interpretation.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const { data, error } = await supabaseForUser(ctx)
      .from("fortune_stick_draws")
      .select("draw_date, stick_number, stick_title, stick_level, stick_poem, interpretation, action_tip, energy_score")
      .order("draw_date", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) return errorResult(error.message);
    return jsonResult(data ?? null);
  },
});
