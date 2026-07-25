import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listAgentBonds from "./tools/list-agent-bonds";
import listAssessmentResults from "./tools/list-assessment-results";
import listSoulFragments from "./tools/list-soul-fragments";
import listConversations from "./tools/list-conversations";
import getConversationMessages from "./tools/get-conversation-messages";
import getLatestFortuneStick from "./tools/get-fortune-stick";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "island-ai-mcp",
  title: "心灵密语 Island AI",
  version: "0.1.0",
  instructions:
    "Tools for 心灵密语 (Island AI). Read the signed-in user's AI character bonds, assessment reports, soul fragments, conversations and daily fortune stick draws. All tools are read-only and scoped to the authenticated user.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listAgentBonds,
    listAssessmentResults,
    listSoulFragments,
    listConversations,
    getConversationMessages,
    getLatestFortuneStick,
  ],
});
