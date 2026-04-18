---
id: configuration-philosophy
title: Configuration Philosophy
sidebar_position: 4
---

# Configuration Philosophy

How a terminal handles configuration tells you a lot about who it's designed for. Ghostty and iTerm2 represent opposite ends of the spectrum.

---

## iTerm2: GUI-first, plist underneath

iTerm2's settings live in a macOS property list file (`~/Library/Preferences/com.googlecode.iterm2.plist`). Every setting is changed through a rich GUI with hundreds of options, organized into tabs and sub-tabs:

- **Profiles:** named configurations with per-profile fonts, colors, key mappings, shell commands
- **Keys:** global and per-profile keybindings configured via a click-to-bind interface
- **Arrangements:** saved window layouts you can restore
- **Triggers:** regex-to-action rules set up in a table editor
- **Advanced:** ~100 additional settings hidden behind a search box

**What's great about this:**
- Discoverable — you can browse all options visually
- No syntax to remember — point, click, done
- Great for beginners who don't want to read docs

**What's painful:**
- The plist is binary by default — you can't read it in a text editor without conversion
- Sharing settings between machines requires exporting a JSON blob manually or using iCloud sync
- Version-controlling your config means committing a 500-line JSON file that's hard to diff
- Settings changed in the GUI aren't self-documenting — there's no "what changed and why" without git blame on a messy file
- Some advanced settings are buried several levels deep and only findable by searching iTerm2 forums

---

## Ghostty: plain text, intentionally minimal

Ghostty's config lives at `~/.config/ghostty/config`. It's a plain text file using a simple `key = value` syntax:

```
theme = GruvboxDarkHard
font-family = JetBrainsMono Nerd Font
font-size = 14
background-opacity = 0.95
```

That's it. No XML, no JSON, no TOML — just key-value pairs, one per line. Comments start with `#`.

**What's great about this:**
- Lives in `~/.config` alongside all your other dotfiles
- Trivially version-controlled with git
- Shareable: paste it in a gist and anyone can replicate your setup
- Diffable: changes are a one-line diff
- Loadable on a new machine in seconds: `cp ~/dotfiles/ghostty/config ~/.config/ghostty/config`

**Hot reload**

Ghostty watches the config file and reloads it when it changes. To force a reload: `Cmd+Shift+,`. You can also run:

```bash
ghostty +reload-config
```

Changes apply to *all open windows* immediately — no restart needed.

**Discovering options**

Since there's no GUI for discovery, Ghostty provides a CLI:

```bash
# List all available config options with descriptions
ghostty +list-actions

# Open the config reference in your browser
open https://ghostty.org/docs/config/reference
```

The [config reference](https://ghostty.org/docs/config/reference) is the single source of truth — every option is documented with its default value, valid inputs, and what it does.

---

## Dotfiles integration

A typical dotfiles repo structure with Ghostty:

```
~/dotfiles/
├── ghostty/
│   └── config          ← symlinked to ~/.config/ghostty/config
├── nvim/
│   └── init.lua
├── zsh/
│   └── .zshrc
└── ...
```

With iTerm2, you'd commit a `com.googlecode.iterm2.plist` that's hundreds of lines of generated JSON — technically version-controlled, but practically unmaintainable.

---

## The tradeoff summarized

| | Ghostty | iTerm2 |
|---|---|---|
| New user experience | Read the docs or reference | Click around in GUI |
| Power user experience | Fast to write, easy to share | Many options, GUI friction |
| Version control | Native (it's a text file) | Possible but awkward |
| Remote / new machine setup | Trivial (symlink or copy) | Export + import flow |
| Discoverability | CLI tools + web docs | GUI settings panels |

---

Next: [Feature gaps — the honest list →](./feature-gaps)
