// Pendo agent analytics. The Pendo snippet defines window.pendo when it loads, so it can be
// missing (for example when an ad blocker stops the snippet).
interface PendoTrackAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent: (
      eventType: "prompt" | "agent_response" | "user_reaction",
      metadata: PendoTrackAgentMetadata,
    ) => void;
  };
}
