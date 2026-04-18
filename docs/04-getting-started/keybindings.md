---
id: keybindings
title: Keybindings
sidebar_position: 4
---

# Keybindings

Ghostty ships with sensible macOS defaults. You can override any binding and add your own.

---

## Viewing current bindings

```bash
ghostty +list-keybinds
```

This lists every active keybind in the format `trigger = action`. Run this before adding custom bindings so you don't accidentally override something you rely on.

To list all *actions* you can bind to:

```bash
ghostty +list-actions
```

---

## Adding custom keybindings

Add `keybind = trigger=action` lines to your config:

```
keybind = cmd+k=clear_screen
keybind = cmd+shift+enter=toggle_fullscreen
keybind = cmd+shift+r=reload_config
```

### Key name format

```
[modifier+modifier+...]key
```

Available modifiers: `cmd`, `ctrl`, `alt`, `shift`, `super`

Key names: `a`–`z`, `0`–`9`, `f1`–`f12`, `enter`, `tab`, `space`, `backspace`, `delete`, `up`, `down`, `left`, `right`, `home`, `end`, `page_up`, `page_down`, and more.

Examples:

```
keybind = ctrl+shift+t=new_tab
keybind = alt+left=previous_tab
keybind = alt+right=next_tab
keybind = cmd+shift+f=toggle_fullscreen
```

---

## Useful keybinds to add

Here are bindings that many developers add to their config:

```
# Clear screen (like Cmd+K in iTerm2)
keybind = cmd+k=clear_screen

# Reload config without restarting
keybind = cmd+shift+r=reload_config

# Toggle fullscreen
keybind = cmd+shift+enter=toggle_fullscreen

# Resize panes with keyboard
keybind = ctrl+shift+left=resize_split:left,10
keybind = ctrl+shift+right=resize_split:right,10
keybind = ctrl+shift+up=resize_split:up,10
keybind = ctrl+shift+down=resize_split:down,10

# Quick font size control
keybind = cmd+equal=increase_font_size:1
keybind = cmd+minus=decrease_font_size:1
keybind = cmd+0=reset_font_size

# Open new tab in same directory
keybind = cmd+t=new_tab
```

---

## Unbinding a default

To remove a default binding, set it to `unbind`:

```
keybind = cmd+d=unbind
```

---

## Key sequences (chords)

Ghostty supports key *sequences* — press two key combos in sequence to trigger an action:

```
keybind = ctrl+a>ctrl+t=new_tab
```

This means: press `Ctrl+A`, then immediately press `Ctrl+T` to open a new tab. This is familiar if you use tmux (where `Ctrl+B` is the prefix).

---

## Per-app keybinding conflicts

Some applications running inside the terminal (like vim or emacs) capture key combos before Ghostty sees them. If a binding isn't working inside an app, the app is likely consuming the key first. In those cases, configure the binding inside the app rather than in Ghostty.

Conversely, if Ghostty is consuming a key that you want to pass through to the app, use `keybind = binding=unbind` to release it.

---

Next: [Themes →](./themes)
