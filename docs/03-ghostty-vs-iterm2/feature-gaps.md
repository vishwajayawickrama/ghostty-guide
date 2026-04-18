---
id: feature-gaps
title: Feature Gaps
sidebar_position: 5
---

# Feature Gaps — The Honest List

No terminal is perfect. Here's an unvarnished look at what each one lacks.

---

## What Ghostty currently lacks (vs iTerm2)

These are real gaps as of Ghostty 1.3.x (April 2026). If any of these are dealbreakers for you, iTerm2 may be the better choice — at least for now.

### tmux integration mode
iTerm2's tmux integration lets each tmux pane appear as a native iTerm2 split pane — you get tmux session persistence *and* iTerm2's UI. Ghostty has no equivalent. If you rely on this for remote session management, it's a significant missing feature.

**Workaround:** Use tmux normally (without integration mode) — Ghostty is a great host for tmux. You just lose the native pane rendering.

### Python scripting / automation API
iTerm2's Python API lets you script complex behaviors: auto-naming windows, reading session output, responding to events, building status bar components. Ghostty has no scripting API.

**Workaround:** Most automation can be handled at the shell level (shell functions, aliases, `direnv`, etc.) rather than inside the terminal emulator.

### Visual trigger system
iTerm2 triggers watch output for regex patterns and fire actions (highlight text, send notifications, run commands). This is useful for alerting on error patterns without a separate log-watching tool.

**Workaround:** Use a tool like `fswatch` or a shell `PROMPT_COMMAND` hook to do similar alerting outside the terminal.

### Named profiles / per-window config
iTerm2 supports multiple named profiles — you can have one for work SSH sessions and another for local development, each with different fonts and colors. Ghostty has a single flat config; all windows use the same settings.

**Workaround:** `window-theme` and `font-size` can be changed per-launch via config args in scripts, but it's not as ergonomic as a profile manager.

### Full shell integration marks
iTerm2 draws visible marks next to each prompt in the scrollback buffer — clickable, navigable, timing-annotated. Ghostty's shell integration enables CWD inheritance and `Cmd+Up/Down` prompt navigation but doesn't render visual marks.

---

## What iTerm2 lacks (vs Ghostty)

### Kitty graphics protocol
No inline images via the standard Kitty protocol. iTerm2 has its own proprietary image protocol (`ESC]1337;File=...`) which older tools support — but `yazi`, `image.nvim`, and most newer tools have standardized on the Kitty protocol. You cannot use these tools with inline images in iTerm2.

### Rendering performance
iTerm2 is roughly 3× slower in throughput benchmarks and ~6× higher latency key-to-screen. For most users this isn't noticeable in casual use — but if you run heavy TUI apps or fast-scrolling output, you'll feel it.

### Cross-platform
iTerm2 is macOS-only. If you work across macOS and Linux (e.g., a Linux VM or dev container with a local terminal), Ghostty runs on both platforms with the same config file. iTerm2 has no Linux presence.

### Embeddability
libghostty will allow the terminal core to be embedded in editors, IDEs, and other apps. iTerm2's architecture is not designed for embedding.

### dotfiles-friendly config
iTerm2's plist-based config is a practical headache for dotfiles repos. Every new machine requires an export/import flow through the GUI.

---

## Things neither does well

- **Full multiplexer replacement:** Both Ghostty and iTerm2 provide native tabs and splits, but neither is a full multiplexer with session persistence on its own. If you need session persistence (reconnect after disconnect), you still need `tmux` or `screen`.
- **AI integration:** Neither has built-in AI assistance. For that, look at Warp.
- **Browser-based terminal:** Neither runs in a browser. For that, look at tools like `ttyd` or hosted services.

---

Next: [Decision rubric — pick the right tool in 30 seconds →](./decision-rubric)
