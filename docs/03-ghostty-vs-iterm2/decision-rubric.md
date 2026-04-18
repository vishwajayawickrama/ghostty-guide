---
id: decision-rubric
title: Decision Rubric
sidebar_position: 6
---

# Decision Rubric — Pick the Right Terminal in 30 Seconds

After going through all the architecture and features, here's the distilled decision guide.

---

## Pick Ghostty if you…

- Want the **fastest, smoothest terminal** on your Mac with no compromises
- Use or plan to use tools that need the **Kitty graphics protocol** (`yazi`, `image.nvim`, `timg`)
- Keep your **dotfiles in git** and want your terminal config right there alongside everything else
- Value **simplicity** — one text file, sensible defaults, done
- Use the terminal on **both macOS and Linux** (e.g., remote servers, VMs, containers with local GUIs)
- Are starting fresh with no existing iTerm2 customization investment
- Prefer a terminal where **the defaults are already good** and configuration is opt-in

---

## Pick iTerm2 if you…

- Depend on **tmux integration mode** for remote session management
- Use or need the **Python scripting API** for automation
- Rely on **triggers** for output monitoring and alerting
- Need **named profiles** — different fonts/colors for different session types
- Prefer **GUI-based configuration** over editing text files
- Have years of iTerm2 configuration, keybindings, and workflows you don't want to rebuild
- Work on a **macOS-only workflow** and have no need for cross-platform support

---

## Pick neither (other options) if you…

- Want a **minimal, config-file-only terminal with no UI chrome** → Alacritty
- Want to **program your terminal in Lua** → WezTerm
- Need **AI-integrated command completions and a modern block-based UX** → Warp
- Are on **Linux only** → Kitty is a strong choice

---

## The migration question

If you're switching from iTerm2 to Ghostty:

1. Most workflows transfer cleanly — Ghostty handles all standard terminal features
2. Check your iTerm2 key mappings: some complex bindings may need reconfiguration
3. tmux users: if you don't use integration mode, the switch is seamless
4. Keep iTerm2 installed for a week while you validate Ghostty handles everything you need
5. Your Ghostty config will be 10–20 lines vs hundreds of lines of plist

Most developers who switch to Ghostty don't go back. The rendering speed and config simplicity tend to be immediately compelling.

---

Ready to get started? [Install Ghostty →](/docs/getting-started/)
