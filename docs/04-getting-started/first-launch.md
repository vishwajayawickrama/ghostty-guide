---
id: first-launch
title: First Launch
sidebar_position: 2
---

# First Launch

Open Ghostty. You're looking at a terminal that already has:

- Your default shell (zsh, bash, or fish — whatever `$SHELL` is set to)
- GPU-accelerated rendering via Metal
- Auto dark/light mode sync
- Shell integration auto-detected
- Basic tab and split support

No configuration required.

---

## Essential keyboard shortcuts

These work out of the box — memorize them first.

### Tabs

| Action | Shortcut |
|---|---|
| New tab | `Cmd+T` |
| Close tab | `Cmd+W` |
| Next tab | `Cmd+Shift+]` |
| Previous tab | `Cmd+Shift+[` |
| Go to tab N | `Cmd+1` … `Cmd+9` |

### Splits (panes)

| Action | Shortcut |
|---|---|
| Split right (vertical split) | `Cmd+D` |
| Split down (horizontal split) | `Cmd+Shift+D` |
| Focus next pane | `Cmd+]` |
| Focus previous pane | `Cmd+[` |
| Close pane | `Cmd+W` |

### Scrollback

| Action | Shortcut |
|---|---|
| Scroll up one page | `Cmd+Page Up` |
| Scroll down one page | `Cmd+Page Down` |
| Jump to top | `Cmd+Home` |
| Jump to bottom | `Cmd+End` |

### Prompt navigation (requires shell integration)

| Action | Shortcut |
|---|---|
| Jump to previous prompt | `Cmd+Up` |
| Jump to next prompt | `Cmd+Down` |

### Utility

| Action | Shortcut |
|---|---|
| Increase font size | `Cmd++` |
| Decrease font size | `Cmd+-` |
| Reset font size | `Cmd+0` |
| Reload config | `Cmd+Shift+,` |
| Toggle fullscreen | `Cmd+Enter` |
| Copy | `Cmd+C` |
| Paste | `Cmd+V` |
| Clear screen | `Cmd+K` |

---

## What Ghostty auto-detects

Ghostty detects your shell automatically and enables shell integration without any manual installation:

- **zsh** — detects `.zshrc`, activates integration
- **bash** — detects `.bashrc`, activates integration
- **fish** — detects fish config, activates integration

You can verify integration is active by checking if `Cmd+Up` jumps to your previous prompt. If it does, integration is working.

---

## Ghostty CLI

Besides opening a terminal, Ghostty ships with a CLI for introspection:

```bash
ghostty +list-themes       # browse all built-in themes
ghostty +list-keybinds     # show all active keybindings
ghostty +list-actions      # show all bindable actions
ghostty +list-fonts        # show fonts Ghostty can see
ghostty +reload-config     # reload config in all open windows
ghostty --help             # top-level help
```

---

Next: [Minimal config — a ready-to-use starting point →](./minimal-config)
