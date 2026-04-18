---
id: shell-integration
title: Shell Integration
sidebar_position: 6
---

# Shell Integration

Shell integration connects Ghostty to your shell in a way that lets the terminal understand *what you're doing* — not just raw bytes.

---

## What shell integration enables

Without shell integration, Ghostty sees a stream of bytes from your shell. With it, Ghostty knows:

- **Where prompts are:** Every prompt location is marked as a semantic boundary
- **Where output starts and ends:** The terminal knows which bytes were printed by a command vs which bytes are prompts
- **Your current working directory:** Ghostty knows what directory you're in at all times

These three things unlock several user-visible features:

| Feature | What it does |
|---|---|
| `Cmd+Up` | Jump to the previous prompt in scrollback |
| `Cmd+Down` | Jump to the next prompt in scrollback |
| New tab/split inherits CWD | Open a new tab and it starts in the same directory, not `$HOME` |
| Window title shows command | The terminal title bar updates to show the running command |
| Cursor shape changes | Cursor changes between block (command mode) and bar (insert mode) |

---

## Enabling shell integration

Shell integration is enabled by default:

```
shell-integration = detect
```

Ghostty auto-detects zsh, bash, and fish and injects the integration script automatically. You don't need to add anything to your shell's rc file.

### Verify it's working

The quickest check: run a few commands, then press `Cmd+Up`. If the cursor jumps to your previous prompt, integration is active.

You can also check the `GHOSTTY_RESOURCES_DIR` environment variable:

```bash
echo $GHOSTTY_RESOURCES_DIR
# /Applications/Ghostty.app/Contents/Resources/ghostty
```

If that's set, Ghostty successfully injected the integration.

---

## Controlling integration features

The `shell-integration-features` option controls which features are active:

```
shell-integration-features = cursor,sudo,title
```

| Feature | What it does |
|---|---|
| `cursor` | Changes cursor shape based on shell mode (vi insert vs normal) |
| `sudo` | Activates macOS Secure Input when `sudo` is detected |
| `title` | Updates window title to show the current command |

To enable all features:

```
shell-integration-features = cursor,sudo,title
```

To disable all features (keep integration but disable extras):

```
shell-integration-features =
```

---

## Manual setup (if auto-detect doesn't work)

If you use a non-standard shell or a customized config that prevents auto-detection, you can manually source the integration script.

First, find the script location:

```bash
ghostty +show-config | grep integration
# or look in:
ls $GHOSTTY_RESOURCES_DIR/shell-integration/
```

For zsh, add to `~/.zshrc`:

```bash
if [[ -n "$GHOSTTY_RESOURCES_DIR" ]]; then
  source "$GHOSTTY_RESOURCES_DIR/shell-integration/zsh/ghostty-integration"
fi
```

This only activates inside Ghostty (the `GHOSTTY_RESOURCES_DIR` check) and has no effect in other terminals.

---

## CWD inheritance in new splits

With shell integration active, new tabs and splits open in your current working directory:

```
Cmd+D   → new split, same directory
Cmd+T   → new tab, same directory
```

Without integration, every new tab opens in `$HOME`. This is one of the most practically useful integration features.

---

Next: [Kitty graphics protocol — inline images →](./kitty-graphics)
