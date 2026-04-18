---
id: install
title: Install Ghostty
sidebar_position: 1
---

# Install Ghostty

There are three ways to install Ghostty on macOS. The Homebrew cask is the easiest.

---

## Option 1: Homebrew (recommended)

```bash
brew install --cask ghostty
```

This installs the latest **stable** release. Homebrew handles updates when you run `brew upgrade`.

### Tip release (latest commit)

If you want to live on the bleeding edge with every fix and feature as it merges:

```bash
brew install --cask ghostty@tip
```

:::caution
The `@tip` cask updates to the latest commit on `main`. It's generally stable but may occasionally have rough edges. Stick to the stable cask unless you're actively following Ghostty development.
:::

---

## Option 2: Download the `.dmg` directly

1. Go to [ghostty.org](https://ghostty.org)
2. Download the latest `.dmg` for macOS
3. Open the `.dmg`, drag Ghostty to your Applications folder
4. Open Ghostty from Launchpad or Spotlight

This is useful if you're on a managed Mac where Homebrew isn't available.

---

## Option 3: Build from source

For contributors or users who need a custom build:

```bash
# Prerequisites: Zig 0.13+, Xcode Command Line Tools
git clone https://github.com/ghostty-org/ghostty.git
cd ghostty
zig build -p /usr/local -Doptimize=ReleaseFast
```

See the [build instructions](https://github.com/ghostty-org/ghostty#building-ghostty) on GitHub for the full process.

---

## Verify the installation

```bash
ghostty --version
```

You should see something like `Ghostty 1.3.1`.

---

## First launch

Open Ghostty from your Applications folder or Spotlight (`Cmd+Space`, type "Ghostty"). You'll see a terminal window with your default shell running and sensible defaults already in place.

Zero configuration required to get started. The next page covers what those defaults give you.

---

Next: [First launch — what you get out of the box →](./first-launch)
