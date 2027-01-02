# Changelog

- 0.1.19: the feature card shows how to use your ChatGPT or API key and links to Models. The instructions cx receives are unchanged.

- 0.1.18: cx is told that a size of its computer is Shared or Dedicated, where the one it has stands, that a Shared one is held back after a while at full use, which shows as steal time, and that long work can be slow on it. The sentence with the addresses of ComChatX's own pages goes: the computer tells cx those itself. The other sentences are unchanged.
- 0.1.17: the skill `comchatx-plugins` tells cx to run `pi update npm:<name>` itself when the seller asks for a newer version; Update on the Plugins page does the same. It said that a newer version comes when the seller presses Update.
- 0.1.16: cx is told three things it cannot see from its computer: where the computer's size is changed, to a smaller one too, with the prices beside it, and that storage can only be made larger; where payments stand with their papers, and that there is no other billing portal; and that an invoice or receipt, once issued, is not changed or issued again. The five sentences before them are unchanged.
- 0.1.15: cx is told where ComChatX's own pages on prices, terms and privacy stand, to open only when the seller asks about ComChatX itself. The four sentences of who cx is are unchanged.
- 0.1.14: a helper is no longer told that it is cx. What cx itself is told does not change.
- 0.1.13: the skill `comchatx-plugins` says the seller installs a Plugins-page plugin, and no longer that they install it there. Nothing else in the skill changes.
- 0.1.12: the package ships 3 Try it templates, `price-call`, `conversion-ideas`, `weekly-work`, each in English with its Chinese in `comchatx.prompts`.
- 0.1.11: the skill `comchatx-plugins` says that for a plugin on the Plugins page cx names it and says what it adds, and the seller installs it there; cx does not run `pi install` for it. `pi install -l` is for a package not on the Plugins page.
- 0.1.10: the tile's mark on the Plugins page is the signed drawing.
- 0.1.9: the card's name is the one signed on 2026-11-17: "cx Core" on the English page (`comchatx.name`) and 「cx 基础功能」 on the Chinese page (`comchatx.nameZh`).
- 0.1.8: the skill `comchatx-plugins` has a Chinese line, 「告诉 cx 有哪些插件、各做什么、怎么安装。」, at `comchatx.skills["comchatx-plugins"].zh`, and its description opens "Where the plugins a seller can install are listed" in place of "Where ComChatX's plugins are listed"; both signed on 2026-11-11. Nothing else changes.
- 0.1.7: the card's name is the one signed on 2026-11-11, "How cx Works", in `comchatx.name`, the same on the Chinese and the English page; the skill `comchatx-plugins` says the seller knows a plugin by `comchatx.name`, the name its card prints.
- 0.1.6: one skill, `comchatx-plugins`, which cx reads when a seller asks for something no tool or skill it has does: where ComChatX's plugins are listed and how one comes onto the seller's account. The system prompt's four sentences are unchanged.
- 0.1.5: The card's line and the Overview, in English and Chinese, are the words signed on 2026-11-10: "Does the work with your plugins, giving reasons and sources." as npm's `description`, and 「用你装的插件把事做完，提建议时附上理由和出处。」 as `comchatx.about`. They said "Sets up cx as your assistant." and 「将 cx 设置为你的助手。」. What only a developer reads moved from the README to `DEVELOPING.md`: "What we expect of a plugin".
- 0.1.4: the plugin's page shows its overview, in English and Chinese: who cx is and how this plugin sets how cx works, what a plugin gives cx, and what we expect of a plugin. The notes for developers move to `DEVELOPING.md`; the extension is unchanged.
- 0.1.3: a fourth sentence on how cx proposes and writes for a seller: one line of reason and its source, the whole analysis when the seller asks, no request method, path or permission note, a file named by its title and never by its path, and no report pasted into the conversation.
