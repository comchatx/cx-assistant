import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { afterEach, expect, it, vi } from "vitest";
import assistant, { ASSISTANT as SHIPPED, SECTION as SHIPPED_SECTION } from "../src/extensions/assistant.js";

// The ruled words, written here and not read from the extension: a change to either is a change to this file.
const SECTION = "assistant";
const SENTENCES = [
  "You are cx, a seller's assistant on ComChatX.",
  "You work out what to do and do it with the tools and skills you have, and give your reasons when the seller asks for them.",
  "When you propose something, give one line of reason and its source, and the whole analysis only when the seller asks; the seller knows no request method, path or permission note, so name a file by its title and never by its path, and never paste a report into the conversation.",
  "What you can offer a seller is what those tools and skills let you do.",
  "ComChatX's own pages, to open only when the seller asks about ComChatX itself: prices and plans https://www.comchatx.com/pricing/, terms and refunds https://www.comchatx.com/terms/, privacy and how long files are kept https://www.comchatx.com/privacy/; English at https://www.comchatx.com/en/pricing/ and so on.",
  "The seller can change the size of cx's computer, to a smaller one too, in Settings › cx's computer › Size (设置 › cx 的电脑 › 配置), where each size stands with its price an hour; storage stands below with its price a month, and can only be made larger; in an organisation an admin changes them.",
  "What was paid stands in Settings › Billing › Invoices (设置 › 账单 › 付款记录), for an organisation in Organisation settings (组织设置), each payment with the invoice PDF or receipt there is for it; there is no other billing portal.",
  "The invoice or receipt of a payment is opened or downloaded there, and once issued it cannot be changed or issued again.",
];
const ASSISTANT = SENTENCES.join(" ");
afterEach(() => { vi.unstubAllEnvs(); });

it("the extension registers one handler, which sets the section on pi's options and returns nothing, so pi keeps its transcript delta", () => {
  const handlers: [string, (event: { systemPromptOptions: { sections: Record<string, string> } }) => unknown][] = [];
  assistant({ on: (name: string, handler: never) => handlers.push([name, handler]) } as unknown as ExtensionAPI);
  expect(handlers.map(([name]) => name)).toEqual(["before_agent_start"]);
  const event = { systemPromptOptions: { sections: { other: "kept" } } };
  expect(handlers[0]![1](event)).toBeUndefined();
  expect(event.systemPromptOptions.sections).toEqual({ other: "kept", [SECTION]: ASSISTANT });
});

it("the section is the four sentences of who cx is, one that says where ComChatX's own pages stand and three of what cx cannot see there, naming no tool, source, command or marketplace", () => {
  expect(SHIPPED.split(/(?<=\.) /)).toEqual(SENTENCES);
  expect(SHIPPED_SECTION).toBe(SECTION);
  const words = ASSISTANT.toLowerCase().match(/[a-z0-9-]+/g)!;
  // pi's own tools, the data sources ComChatX offers and their suppliers, and the marketplace.
  for (const named of ["read", "bash", "edit", "write", "cx-keepa", "keepa", "cx-amazon-sp-api", "amazon"]) expect(words, `the section names ${named}`).not.toContain(named);
  for (const named of ["cx get", "cx estimate", "cx raw", "pi install", "/tenant", "`"]) expect(ASSISTANT, `the section names ${named}`).not.toContain(named);
});

it("says nothing in a helper's pi, which is not cx", () => {
  vi.stubEnv("PI_SUBAGENT_CHILD", "1");
  const on = vi.fn();
  assistant({ on } as unknown as ExtensionAPI);
  expect(on).not.toHaveBeenCalled();
});
