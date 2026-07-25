import { defineTool } from "@lovable.dev/mcp-js";
import { errorResult, jsonResult, supabaseForUser, unauthorized } from "./_supabase";

export default defineTool({
  name: "list_agent_bonds",
  title: "查看角色羁绊",
  description: "List the signed-in user's bond level, total turns and unlocked easter eggs for every AI character.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_input, ctx) => {
    if (!ctx.isAuthenticated()) return unauthorized();
    const { data, error } = await supabaseForUser(ctx)
      .from("agent_bonds")
      .select("agent_id, bond_level, total_turns, energy_bits, easter_eggs_found, updated_at")
      .order("bond_level", { ascending: false });
    return error ? errorResult(error.message) : jsonResult(data ?? []);
  },
});
