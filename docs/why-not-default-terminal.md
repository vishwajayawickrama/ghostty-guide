---
id: why-not-default-terminal
title: Why Not Terminal.app?
sidebar_position: 2
---

# Why Not macOS Terminal.app?

Before we talk about Ghostty, let's be honest about what we're replacing and *why*. Terminal.app isn't broken — it ships with every Mac and it works fine for basic use. But "fine for basic use" is exactly where it stops.

---

## What Terminal.app actually is

Terminal.app is Apple's built-in terminal emulator. It wraps a PTY (pseudoterminal) and renders output using macOS's standard drawing APIs. It has received incremental improvements over the years — true-color support, tabs, basic split panes — but its rendering pipeline is fundamentally old: **CPU-drawn, not GPU-accelerated**.

That matters more than you might expect once you start doing real developer work.

---

## Concrete pain points (with use cases)

### 1. Slow rendering in TUI applications

Tools like `btop`, `k9s`, `lazydocker`, and `lazygit` draw complex interfaces that update rapidly. On Terminal.app, you'll see:

- Visible redraw flicker when scrolling or resizing
- Noticeable lag when an output-heavy process is running (e.g., `docker build`)
- Frame drops when multiple panes update simultaneously

**Root cause:** Terminal.app redraws using CPU-based Core Graphics calls. There's no dedicated render thread — drawing competes with everything else the UI thread is doing.

### 2. Broken Nerd Font rendering and ligatures

Modern shell prompts (Starship, Powerlevel10k) and editors (Neovim with a Nerd Font) rely on:

- Patched fonts with thousands of icon glyphs ("Nerd Fonts")
- Ligatures that merge `!=` into `≠` or `->` into `→`

Terminal.app has inconsistent Nerd Font support — glyph widths often misalign, causing icons to overlap with text or leave gaps. Ligature support exists but is unreliable across fonts.

### 3. No Kitty graphics protocol

The [Kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/) allows terminal applications to display **actual images** inline. This powers:

- `yazi` (file manager with image thumbnails)
- `nvim` with `image.nvim` (images inside Neovim)
- `timg` (view images directly in the terminal)

Terminal.app has no support for this protocol. You get placeholder characters or nothing at all.

### 4. The tmux + Neovim + lazygit combo

A very common developer workflow: Neovim in one pane, a shell in another, `lazygit` in a third. Terminal.app's tab/split model gets painful here:

- Splits are limited and not keyboard-navigable the way a tiling setup expects
- No per-pane title bar or status integration
- Resizing panes requires the mouse; there's no keyboard resize binding
- Each pane uses the same shell profile — no per-split environment inheritance

### 5. True-color issues over SSH

When you SSH into a remote server and run `nvim` or `htop` with a true-color theme, Terminal.app may:

- Render 256-color fallbacks instead of 24-bit colors
- Display wrong background colors in certain themes
- Lose theme fidelity when the remote `TERM` setting isn't recognized

This happens because Terminal.app reports itself as `xterm-256color`, which many modern tools treat as a signal to downgrade color output.

### 6. No semantic prompt integration

Modern terminals can understand *where your prompt ends and output begins* (shell integration). This enables:

- Jump between prompts with a keyboard shortcut
- Select entire command output with one click
- New tabs/splits that inherit the current working directory

Terminal.app has partial shell integration support (added in macOS Ventura), but it's limited to the built-in shell detection and can't be extended.

---

## When Terminal.app is perfectly fine

Not everyone needs a third-party terminal. Terminal.app is a good fit if you:

- Occasionally run a command or two (not your primary work environment)
- Don't use TUI applications, Neovim, or complex prompts
- Prefer zero-setup — it's already there, no install needed
- Are on a locked-down corporate Mac where you can't install apps

If that's you, stop here. But if you spend hours in the terminal every day, read on.

---

## The bottom line

Terminal.app is a reliable baseline, not a power tool. The moment you want GPU-smooth rendering, inline images, great font support, or a config you can check into git, you've outgrown it.

Next: [The terminal landscape →](./terminal-landscape)
