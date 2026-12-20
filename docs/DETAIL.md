# Old QQ chat window

A small, removable styling layer for the DeepSeek Harness conversation area.
It is meant to sit on top of the Windows XP Luna skin.

- A small square avatar mark beside each message
- Pale-blue, square-cornered bubbles with small tails on both sides
- A light blue chat-window backdrop and a "与 DeepSeek 聊天中..." strip
- A time + copy row under each user message, with no "我" nickname label
- An old-QQ-style input card and a rectangular "发送(S)" button
- A classic paged "滴滴滴" sound when a reply starts and a distinct old-QQ
  system-message sound when an approval is waiting

Sound controls live in Settings → 老 QQ 聊天窗: an enable switch, a volume
slider (default 70%) and two preview buttons (incoming, approval).
Preferences are saved in the browser's localStorage under
`dsh-qq-chat:sound-preferences`.

The two square avatars are the WebP files in this package, embedded as data
URIs: the user's profile avatar on your messages and a small blue dolphin on
the assistant's answers.

It changes styling and adds a small click/keyboard/DOM listener for the two
sounds. All buttons, menus, copying, branching, streaming, the composer and
session behavior remain the host's own.
