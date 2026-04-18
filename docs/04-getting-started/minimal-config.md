---
id: minimal-config
title: Minimal Config
sidebar_position: 3
---

# Minimal Config

Ghostty's config lives at `~/.config/ghostty/config`. Create it if it doesn't exist:

```bash
mkdir -p ~/.config/ghostty
touch ~/.config/ghostty/config
```

Then open it with your editor:

```bash
nvim ~/.config/ghostty/config
# or: code ~/.config/ghostty/config
```

---

## Ready-to-use starting config

Copy this, then adjust to taste:

```
# ── Appearance ──────────────────────────────────────────────────
theme = GruvboxDarkHard
font-family = JetBrainsMono Nerd Font
font-size = 14
background-opacity = 0.95
background-blur-radius = 20

# ── Cursor ──────────────────────────────────────────────────────
cursor-style = block
cursor-style-blink = false

# ── Window ──────────────────────────────────────────────────────
window-padding-x = 12
window-padding-y = 10
window-theme = auto

# ── Shell ───────────────────────────────────────────────────────
shell-integration = detect
shell-integration-features = cursor,sudo,title

# ── Input ───────────────────────────────────────────────────────
mouse-hide-while-typing = true
macos-option-as-alt = true

# ── Copy / Paste ─────────────────────────────────────────────────
copy-on-select = clipboard
clipboard-read = allow
clipboard-write = allow

# ── Scrollback ──────────────────────────────────────────────────
scrollback-limit = 10000
```

After saving, press `Cmd+Shift+,` in any open Ghostty window to hot-reload.

---

## What each setting does

### Theme and font

```
theme = GruvboxDarkHard
```
Sets the color scheme. See the [Themes page](./themes) for alternatives and how to preview them.

```
font-family = JetBrainsMono Nerd Font
font-size = 14
```
The font family must be installed. Install JetBrains Mono Nerd Font with:
```bash
brew install --cask font-jetbrains-mono-nerd-font
```

### Background opacity and blur

```
background-opacity = 0.95
background-blur-radius = 20
```
Gives a frosted glass look — you can faintly see what's behind the terminal. Set `background-opacity = 1` to disable transparency.

:::tip
Background blur only works with macOS window compositing. If you're running Ghostty in a virtual machine, set `background-blur-radius = 0`.
:::

### Window padding

```
window-padding-x = 12
window-padding-y = 10
```
Adds breathing room between text and the window edge. Purely aesthetic — adjust to your preference.

### `window-theme = auto`

Automatically switches your terminal's window chrome (title bar, sidebar) when macOS switches between light and dark mode. The `theme` color scheme also needs to handle this — see [Themes](./themes) for dual light/dark themes.

### `macos-option-as-alt = true`

Without this, the macOS Option key sends special Unicode characters (like `Alt+B` sending `∫`) instead of terminal escape sequences. With it, Option key acts as the standard terminal Alt/Meta key — required for most vim/readline shortcuts like:
- `Alt+B` / `Alt+F` — move word backward / forward in readline
- `Alt+D` — delete word forward

### `copy-on-select = clipboard`

Copies selected text to the clipboard automatically (like X11 selection behavior). Remove this if you prefer explicit `Cmd+C`.

### `shell-integration-features`

```
shell-integration-features = cursor,sudo,title
```
- `cursor` — changes the cursor shape when you're in insert mode (e.g., in vim)
- `sudo` — enables secure input when `sudo` is detected
- `title` — sets the window title to the current command

---

## Finding more options

The full list of config options is at [ghostty.org/docs/config/reference](https://ghostty.org/docs/config/reference). There are ~100 options; the config above covers 90% of what most users need.

You can also run:
```bash
ghostty +list-actions   # all bindable actions (useful for keybinds)
```

---

Next: [Keybindings →](./keybindings)
