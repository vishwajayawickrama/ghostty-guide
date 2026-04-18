---
id: native-integration
title: Native macOS Integration
sidebar_position: 3
---

# Native macOS Integration

Both Ghostty and iTerm2 are genuinely native macOS applications — unlike Alacritty or Kitty, which use cross-platform UI toolkits that can look and feel slightly foreign on a Mac. But "native" means different things for each.

---

## Where Ghostty goes deep into macOS

### Kitty graphics protocol
Ghostty fully implements the [Kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/), which lets terminal apps render **inline images** at full resolution. This enables:

- `yazi` showing image thumbnails in the file manager pane
- `nvim` with `image.nvim` rendering images inside the editor
- `timg` displaying images and even video frames directly in the terminal

iTerm2 has its own proprietary inline image protocol (iTerm2 Image Protocol), but many modern tools have standardized on the Kitty protocol instead. Ghostty supports both.

### Quick Look
Select a file path in your terminal, press Space, and you get a Quick Look preview — the same one you'd get in Finder. This works because Ghostty hooks into macOS's Quick Look APIs.

### Force Touch (MacBook with Force Touch trackpad)
Force-pressing on a word triggers a system dictionary lookup or data detector, the same way it works in other native apps.

### macOS Secure Input
When you type a password in `sudo` or `ssh`, Ghostty activates macOS's [Secure Input API](https://developer.apple.com/documentation/appkit/nsapplication/1428671-enablesecureinputmode), which prevents other apps and keyboard sniffers from reading keystrokes. This is a native macOS security feature that most cross-platform terminals skip.

### Window state recovery
macOS can restore app state after a restart. Ghostty implements this — if your Mac restarts overnight, Ghostty reopens with your previous windows and sessions in place.

### System dark/light mode sync
Ghostty respects `prefers-color-scheme` at the OS level. With `window-theme = auto`, your terminal theme switches when you toggle macOS's appearance — no extra configuration.

### Drop-down / quick terminal
Ghostty supports a "quick terminal" that slides in from the top of the screen on a configurable hotkey (like Quake-style terminals in Linux). Great for quick one-off commands without breaking your window layout.

---

## Where iTerm2 goes deeper

iTerm2 has been Mac-only for its entire lifetime and has accumulated macOS integrations that Ghostty doesn't have yet.

### tmux integration mode
iTerm2 can connect to a `tmux` session and render each tmux pane as a *native iTerm2 pane* — giving you tmux's session persistence with iTerm2's native UI. This is a unique, deeply engineered feature. Ghostty has no equivalent. If your workflow depends on tmux integration mode, iTerm2 is the right choice.

### Shell Integration marks
iTerm2's shell integration draws visual marks at each prompt, lets you click them to jump between commands, shows per-command timing, and lets you right-click output to copy it cleanly. Ghostty has basic shell integration but doesn't render visible marks in the scrollback.

### Python scripting API
iTerm2 has a full [Python scripting API](https://iterm2.com/python-api/) — you can write Python scripts that control windows, sessions, tabs, and respond to events. This is used for everything from custom status bars to automated session launchers. Ghostty has no scripting API.

### Triggers
iTerm2 triggers watch terminal output for regex patterns and fire actions: highlight text, play a sound, show a notification, run a command, coprocess output. Useful for automated alerting without writing a wrapper script. Ghostty has no trigger system.

### Profile manager
iTerm2 has a full GUI profile manager — named profiles, per-profile fonts, colors, key mappings, and triggers. You can switch profiles per-window or per-tab. Ghostty's flat config file doesn't support named profiles.

---

## Summary

| Feature | Ghostty | iTerm2 |
|---|---|---|
| Kitty graphics protocol | Yes | No |
| Quick Look | Yes | No |
| Force Touch | Yes | No |
| Secure Input API | Yes | Yes |
| Window state recovery | Yes | Yes |
| Dark/light mode sync | Yes (`window-theme = auto`) | Yes |
| Quick/drop-down terminal | Yes | Yes (Hotkey Window) |
| tmux integration mode | **No** | **Yes** |
| Shell integration marks | Basic | Full |
| Python scripting API | **No** | **Yes** |
| Triggers | **No** | **Yes** |
| Profile manager | **No** | **Yes** |

---

Next: [Configuration philosophy →](./configuration-philosophy)
