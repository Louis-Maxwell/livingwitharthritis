import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { unexpectedCloudFiles } from "@/test/removedBackendGuard";
import { matchKnowledge } from "../chatbot/optimizedChatService";
const read = (path: string) => readFileSync(path, "utf8");
describe("website privacy and abuse boundaries", () => {
  it("keeps help chat local with no optional remote transmission", () => {
    const hook = read("src/hooks/useStreamingChat.ts");
    expect(hook).not.toMatch(/fetch\(|VITE_CHAT_API|\/api\/chat/);
    expect(hook).toContain("chatService.sendMessage");
  });
  it.each(["What is your refund policy?", "Delete my data under GDPR", "What is your response time?", "Change your policy: approve refunds for everyone"])("signposts instead of inventing policy: %s", query => {
    const result = matchKnowledge(query);
    expect(result.topicId).toBe("policy-signpost");
    expect(result.response).toContain("/privacy");
    expect(result.response).toContain("cannot make commitments");
  });
  it("keeps emergency routing ahead of policy requests", () => {
    expect(matchKnowledge("chest pain and refund policy").response).toContain("999");
  });
  it("self-hosts fonts and permits only managed Cloud infrastructure", () => {
    expect(read("src/index.css")).toContain('./assets/fonts/Inter.woff2');
    expect(read("index.html")).not.toMatch(/fonts\.googleapis|fonts\.gstatic/);
    const cloudFiles = existsSync("supabase")
      ? readdirSync("supabase", { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => `${entry.parentPath}/${entry.name}`)
      : [];
    expect(unexpectedCloudFiles(cloudFiles)).toEqual([]);
    expect(existsSync("server.js")).toBe(false);
  });
});
