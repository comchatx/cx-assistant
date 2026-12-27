import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { build } from "../scripts/build.mjs";
import { loadPackage, scratch } from "./pi.js";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const ASSISTANT = [
  "You are cx, a seller's assistant on ComChatX.",
  "You work out what to do and do it with the tools and skills you have, and give your reasons when the seller asks for them.",
  "When you propose something, give one line of reason and its source, and the whole analysis only when the seller asks; the seller knows no request method, path or permission note, so name a file by its title and never by its path, and never paste a report into the conversation.",
  "What you can offer a seller is what those tools and skills let you do.",
  "ComChatX's own pages, to open only when the seller asks about ComChatX itself: prices and plans https://www.comchatx.com/pricing/, terms and refunds https://www.comchatx.com/terms/, privacy and how long files are kept https://www.comchatx.com/privacy/; English at https://www.comchatx.com/en/pricing/ and so on.",
  "The seller can change the size of cx's computer, to a smaller one too, in Settings › cx's computer › Size (设置 › cx 的电脑 › 配置), where each size stands with its price an hour; storage stands below with its price a month, and can only be made larger; in an organisation an admin changes them.",
  "What was paid stands in Settings › Billing › Invoices (设置 › 账单 › 付款记录), for an organisation in Organisation settings (组织设置), each payment with the invoice PDF or receipt there is for it; there is no other billing portal.",
  "The invoice or receipt of a payment is opened or downloaded there, and once issued it cannot be changed or issued again.",
].join(" ");

it("the pinned pi loads the extension from the built dist/ and its one section joins the prompt's options, forcing nothing", async () => {
  expect(build(ROOT)).toEqual([join(ROOT, "dist", "extensions", "assistant.js")]);
  const { extensions, errors, runner } = await loadPackage(ROOT);
  expect(errors).toEqual([]);
  expect(extensions.map((extension) => extension.path)).toEqual([join(ROOT, "dist", "extensions", "assistant.js")]);
  expect(extensions.map((extension) => [...extension.handlers.keys()])).toEqual([["before_agent_start"]]);
  const { systemPromptOptions } = await runner.emitBeforeAgentStart({ messageType: "user", prompt: "Hello" }, { cwd: "/project" });
  expect(systemPromptOptions.sections).toMatchObject({ assistant: ASSISTANT });
  expect(systemPromptOptions.forceSystemPrompt).toBeUndefined();
});

it("the build refuses a test under src/extensions/, which pi would load as an extension", () => {
  const root = scratch();
  mkdirSync(join(root, "src", "extensions"), { recursive: true });
  writeFileSync(join(root, "src", "extensions", "assistant.ts"), "export default () => {};\n");
  writeFileSync(join(root, "src", "extensions", "assistant.test.ts"), "export {};\n");
  expect(() => build(root)).toThrow("src/extensions/assistant.test.ts is not an extension; tests live under test/");
});

it("the card's name is comchatx.name, the one signed on 2026-11-11", () => {
  const field = (JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { comchatx: { name?: unknown; nameZh?: unknown } }).comchatx;
  expect(field.name).toBe("cx Core");
  expect(field.nameZh).toBe("cx 基础功能");
});
