---
id: intermediate-tips
title: Intermediate Tips
sidebar_position: 8
---

# Intermediate Tips

You have Ghostty installed, configured, and themed. Here's the next level.

---

## tmux and Ghostty: when to use which

Ghostty provides native tabs and splits. tmux provides session persistence, remote detach/attach, and custom layouts. You don't have to choose one — but you should know what each does best.

### Use Ghostty native splits when:
- You're working locally and don't need session persistence
- You want keyboard-navigable panes without configuring tmux
- You want CWD inheritance from shell integration

### Use tmux when:
- You SSH into a remote server and need to detach/reattach
- You want to persist a session across Terminal restarts or machine reboots
- You have a complex predefined layout you restore with a tmux config or script

### Using both together
Many developers run Ghostty with native tabs for local work and tmux inside a specific Ghostty tab for remote/persistent work. There's no conflict — tmux runs inside Ghostty just like inside any other terminal.

```bash
# Connect to or create a persistent session
tmux new-session -As main
```

:::tip
Don't nest Ghostty splits *inside* a tmux session — it works but creates confusion around keybinding conflicts. Pick one layer per workflow.
:::

---

## Syncing your config with dotfiles

Ghostty's config is just a text file. If you use a dotfiles repo:

```bash
# Move the config into your dotfiles repo
mkdir -p ~/dotfiles/ghostty
mv ~/.config/ghostty/config ~/dotfiles/ghostty/config

# Symlink it back
mkdir -p ~/.config/ghostty
ln -s ~/dotfiles/ghostty/config ~/.config/ghostty/config
```

Now your Ghostty config is version-controlled alongside your zshrc, nvim config, etc. On a new machine:

```bash
git clone your-dotfiles ~/dotfiles
ln -s ~/dotfiles/ghostty/config ~/.config/ghostty/config
```

---

## Auto dark/light mode

Ghostty can switch themes automatically when macOS switches between dark and light appearance:

```
# In ~/.config/ghostty/config
window-theme = auto
theme = light:Catppuccin Latte,dark:Catppuccin Mocha
```

This uses `light:` and `dark:` prefixes in the `theme` value. Ghostty reads macOS's `NSAppearance` and picks the appropriate theme.

Combined with a Nerd Font and a prompt like [Starship](https://starship.rs/), your entire terminal environment adapts seamlessly.

---

## Quick terminal (drop-down / Quake-style)

Ghostty supports a system-wide hotkey that drops a terminal from the top of the screen — like Quake's developer console, or Visor for iTerm2.

Enable it in your config:

```
quick-terminal-position = top
quick-terminal-screen = main
keybind = global:ctrl+grave_accent=toggle_quick_terminal
```

- `ctrl+grave_accent` is `Ctrl+`` (backtick)
- The terminal slides in and out from the top of your main screen
- It persists its session — close it and reopen without losing state

You can adjust the position:
```
quick-terminal-position = top      # slides from top (default)
quick-terminal-position = bottom   # slides from bottom
quick-terminal-position = left     # slides from left
quick-terminal-position = right    # slides from right
```

---

## Useful quality-of-life settings

```
# Open URLs in the browser on Cmd+Click
open-url = true

# Don't confirm closing a window with running processes
confirm-close-surface = false

# Minimum contrast ratio for text (accessibility)
minimum-contrast = 1.1

# Font with fallback for missing glyphs
font-family = JetBrainsMono Nerd Font
font-family = Apple Color Emoji

# Use the system clipboard for mouse selection
copy-on-select = clipboard
```

---

## Environment variables per session

Ghostty doesn't have per-profile configs, but you can launch Ghostty with custom environment variables using a shell alias or script:

```bash
# ~/.zshrc
alias work-terminal='env WORK_ENV=true ghostty'
alias personal-terminal='ghostty'
```

Or use `direnv` — when you `cd` into a project directory, it automatically loads environment variables from a `.envrc` file, which affects every command you run in that directory.

---

## Adjusting scrollback

```
scrollback-limit = 50000
```

Default is 10,000 lines. For heavy log watching or build output, bump this up. Be aware that large scrollbacks consume more memory.

---

## Hyperlinks (OSC 8)

Ghostty supports [OSC 8 hyperlinks](https://gist.github.com/egmontkob/eb114294efbcd5adb1944c9f3cb5feda) — when a tool outputs a clickable link, `Cmd+Click` opens it in your browser. Tools like `delta` (git diff pager), modern `ls` implementations, and `gh` CLI use this.

No configuration needed — it works out of the box.

---

Feeling confident with Ghostty? Let's look at what can go wrong.

Next: [Troubleshooting →](../troubleshooting)
