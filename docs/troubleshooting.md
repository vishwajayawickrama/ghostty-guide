---
id: troubleshooting
title: Troubleshooting
sidebar_position: 6
---

# Troubleshooting

A collection of fixes for the issues most commonly encountered when setting up or switching to Ghostty.

---

## Option key doesn't send Meta / Alt in vim or readline

**Symptom:** Pressing `Option+B` in the terminal inserts `∫` instead of moving back one word. `Alt+D` doesn't delete a word. vim mappings using `<A-...>` don't fire.

**Fix:** Add to your config:

```
macos-option-as-alt = true
```

macOS intercepts the Option key to produce Unicode characters by default. This setting tells Ghostty to send the standard terminal escape sequence (`\e`) instead, which programs like vim, readline, and emacs expect.

**Hot-reload with `Cmd+Shift+,`** — no restart needed.

---

## Nerd Font icons show as empty boxes or incorrect glyphs

**Symptom:** Your prompt or nvim shows boxes (`□`) instead of icons, or icons are misaligned with text.

**Step 1 — Check if the font is installed:**

```bash
ghostty +list-fonts | grep -i "Nerd"
```

If nothing appears, the font isn't installed. Install it:

```bash
brew install --cask font-jetbrains-mono-nerd-font
# or for another Nerd Font:
brew install --cask font-fira-code-nerd-font
```

**Step 2 — Set the correct font family name in your config:**

The font name must exactly match what the system reports. Use:

```bash
ghostty +list-fonts | grep -i jetbrains
```

Then use that exact string in your config:

```
font-family = JetBrainsMono Nerd Font
```

Common mistake: using `JetBrains Mono` (the non-Nerd version) instead of `JetBrainsMono Nerd Font`.

**Step 3 — Verify your prompt/tool is using the same font:**

If you're using Starship, its config at `~/.config/starship.toml` doesn't set fonts — the terminal font does. If icons appear in Ghostty but not when SSH'd into a server, the remote server's terminal emulator or font is the issue, not Ghostty.

---

## Config changes aren't applying

**Symptom:** You edited `~/.config/ghostty/config` but nothing changed.

**Fix 1:** Press `Cmd+Shift+,` in any open Ghostty window. This hot-reloads the config.

**Fix 2:** If the config has a syntax error, Ghostty will silently ignore the file. Check the log:

```bash
# Run Ghostty from the command line and watch for errors
/Applications/Ghostty.app/Contents/MacOS/ghostty 2>&1 | head -50
```

**Fix 3:** Confirm you're editing the right file:

```bash
cat ~/.config/ghostty/config
```

If this prints nothing or the wrong content, your config file isn't where Ghostty is looking. Ghostty follows the XDG Base Directory spec — `$XDG_CONFIG_HOME/ghostty/config`, defaulting to `~/.config/ghostty/config`.

---

## SSH: remote server doesn't recognize `xterm-ghostty`

**Symptom:** After SSH'ing into a server, you see garbled output, or commands like `nano` or `htop` fail with "unknown terminal" errors.

**Why it happens:** Ghostty sets `TERM=xterm-ghostty` by default. Remote servers need a corresponding terminfo entry installed to understand this value. Most servers don't have it pre-installed.

**Fix 1 (quickest) — Override TERM for SSH sessions:**

Add to `~/.zshrc` or `~/.bashrc`:

```bash
alias ssh='TERM=xterm-256color ssh'
```

Or set it per-session:

```bash
TERM=xterm-256color ssh user@server
```

**Fix 2 (better) — Install Ghostty's terminfo on the remote server:**

```bash
# From your local machine, copy the terminfo entry to the server
ghostty +show-config --default-only | grep terminfo
# Or copy the terminfo file directly:
scp /Applications/Ghostty.app/Contents/Resources/ghostty/terminfo/x/xterm-ghostty user@server:~
ssh user@server
tic ~/xterm-ghostty
rm ~/xterm-ghostty
```

Once installed, `TERM=xterm-ghostty` works natively on that server.

**Fix 3 — Use a server-side config:**

In `~/.ssh/config`:

```
Host my-server
  HostName my-server.example.com
  SetEnv TERM=xterm-256color
```

---

## Background blur not working

**Symptom:** You set `background-opacity` and `background-blur-radius` but there's no blur effect.

**Causes:**
1. **Virtual machine:** Background blur requires macOS's compositor. Inside VMs (VMware, Parallels, UTM), the compositor isn't available. Set `background-blur-radius = 0`.
2. **Low `background-opacity`:** Set to at least `0.8` or lower for visible blur. At `1.0` (fully opaque), blur has no visible effect.
3. **Desktop wallpaper too similar:** The blur blends with whatever is behind the window — if your wallpaper is a similar color to your terminal theme, the effect is invisible.

---

## Colors look washed out or wrong on an external monitor

**Symptom:** Terminal colors look different on an external display vs the built-in MacBook display.

**Likely cause:** Your external monitor may have a different color profile or HDR setting.

**Fix:**
1. System Settings → Displays → select your external monitor → Color Profile → `sRGB IEC61966-2.1`
2. If the issue is only in the terminal, check `System Settings → Displays → Color Profile` for the built-in display too

Ghostty uses Metal rendering which respects the display's ICC profile. Mismatched profiles between displays cause perceived color differences.

---

## Ghostty crashes on launch

**Fix:**
1. Check that your macOS version meets the minimum (macOS 12 Monterey or later)
2. If you installed via `@tip`, the latest commit may have a regression — switch to stable:
   ```bash
   brew uninstall --cask ghostty@tip
   brew install --cask ghostty
   ```
3. Check the macOS crash log: Console.app → Crash Reports → filter for "ghostty"
4. Report the crash at [github.com/ghostty-org/ghostty/issues](https://github.com/ghostty-org/ghostty/issues)

---

Next: [Where to go from here →](./next-steps)
