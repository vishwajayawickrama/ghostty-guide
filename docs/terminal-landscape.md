---
id: terminal-landscape
title: The Terminal Landscape
sidebar_position: 3
---

# The Terminal Landscape

There are more terminal emulators than you probably expect. Here's a quick map so you can orient yourself before we go deep on Ghostty.

---

## Quick comparison table

| Terminal | Renderer | Config style | Platform | Headline trait |
|---|---|---|---|---|
| **Terminal.app** | CPU (Core Graphics) | GUI only | macOS | Ships with macOS, zero setup |
| **iTerm2** | Metal (bolt-on) | GUI + plist | macOS only | Most features, longest track record |
| **Ghostty** | Metal (native) | Plain text file | macOS + Linux | Fast, native, simple config |
| **Alacritty** | OpenGL / Metal | YAML / TOML | Cross-platform | Minimal, GPU-first, no tabs |
| **WezTerm** | OpenGL / Metal | Lua | Cross-platform | Fully scriptable |
| **Kitty** | OpenGL | Conf file | macOS + Linux | Kitty graphics pioneer, tiling layouts |
| **Warp** | GPU | GUI | macOS + Linux | AI-integrated, modern block-based UX |

---

## Who are these for?

**iTerm2** — You need the deepest macOS integration, a Python scripting API, tmux integration mode, or you've built years of muscle memory around it. The GUI is discoverable and well-documented. The tradeoff is performance and a GUI-centric config that's awkward to version-control.

**Ghostty** — You want modern performance with native macOS behavior and a config that lives in a text file next to your dotfiles. Opinionated defaults mean you get a great experience out of the box, and you can tune from there.

**Alacritty** — You want the absolute fastest renderer, don't need tabs or splits built into the terminal (you use tmux for that), and prefer extreme minimalism. No native UI chrome — just a window.

**WezTerm** — You want to program your terminal in Lua. Powerful for teams with custom workflows or unusual key routing needs. Slightly more complex to configure.

**Kitty** — The original Kitty graphics protocol terminal. Strong tiling layout system. Slightly rougher native macOS integration than Ghostty.

**Warp** — You want AI command completions and a block-based UX that feels more like a modern IDE than a classic terminal. Different philosophy from all the others; account required.

---

## Why this guide focuses on Ghostty

Ghostty hits the best point on the curve for most macOS developers in 2026:

- **Fast enough** to be in the same benchmark tier as Alacritty
- **Native enough** to feel like a Mac app, not an X11 port
- **Simple enough** that a beginner can configure it in 10 minutes
- **Deep enough** that an advanced user can do everything they need

And it's [open source](https://github.com/ghostty-org/ghostty), built by [Mitchell Hashimoto](https://mitchellh.com/) (co-founder of HashiCorp), and its architecture is genuinely interesting — which is worth understanding even if you end up choosing a different terminal.

---

Next: [Ghostty vs iTerm2 — the deep dive →](/docs/ghostty-vs-iterm2/)
