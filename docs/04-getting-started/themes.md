---
id: themes
title: Themes
sidebar_position: 5
---

# Themes

Ghostty ships with a large library of built-in themes and supports custom themes.

---

## Browsing built-in themes

```bash
ghostty +list-themes
```

This prints every available theme with a short preview. The output is paginated — press Space or Enter to scroll, `q` to quit.

You can also filter by name:

```bash
ghostty +list-themes | grep -i catppuccin
ghostty +list-themes | grep -i gruvbox
```

---

## Setting a theme

In `~/.config/ghostty/config`:

```
theme = TokyoNight
```

Hot-reload with `Cmd+Shift+,` — no restart needed.

---

## Recommended themes

These are popular, well-designed choices that hold up in both heavy coding sessions and long terminal use:

### Dark themes

| Theme | Vibe |
|---|---|
| `GruvboxDarkHard` | Warm, retro, earthy tones — easy on the eyes |
| `TokyoNight` | Cool blue-purple, high contrast, very popular in the Neovim community |
| `Catppuccin Mocha` | Soft pastels on dark, excellent color differentiation |
| `Nord` | Icy Nordic palette, minimal and calm |
| `OneDark` | The Atom dark theme — clean and familiar |
| `Dracula` | High-contrast purple palette |

### Light themes

| Theme | Vibe |
|---|---|
| `GruvboxLight` | Warm cream background, classic feel |
| `Catppuccin Latte` | Light pastel, very readable |
| `TokyoNight Day` | Soft daylight version of TokyoNight |
| `OneLight` | Clean and neutral |
| `Solarized Light` | Classic warm light theme with precise contrast ratios |

---

## Auto dark/light switching

To automatically switch themes when macOS toggles appearance:

```
theme = light:GruvboxLight,dark:GruvboxDarkHard
```

Or with any combination:

```
theme = light:Catppuccin Latte,dark:Catppuccin Mocha
```

Combined with `window-theme = auto`, your entire terminal — including the title bar — adapts to the system theme.

---

## Creating a custom theme

Themes are defined as color config files. Create a new file at:

```
~/.config/ghostty/themes/my-theme
```

A minimal theme file defines 16 terminal colors plus foreground/background:

```
palette = 0=#1d2021
palette = 1=#cc241d
palette = 2=#98971a
palette = 3=#d79921
palette = 4=#458588
palette = 5=#b16286
palette = 6=#689d6a
palette = 7=#a89984
palette = 8=#928374
palette = 9=#fb4934
palette = 10=#b8bb26
palette = 11=#fabd2f
palette = 12=#83a598
palette = 13=#d3869b
palette = 14=#8ec07c
palette = 15=#ebdbb2
foreground = #ebdbb2
background = #1d2021
cursor-color = #ebdbb2
selection-foreground = #1d2021
selection-background = #d5c4a1
```

Then reference it by name in your config:

```
theme = my-theme
```

---

## Community themes

The [Ghostty GitHub repository](https://github.com/ghostty-org/ghostty) includes dozens of community-contributed themes in the `themes/` directory. To install one manually, copy the theme file into `~/.config/ghostty/themes/`.

---

Next: [Shell integration →](./shell-integration)
