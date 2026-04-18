---
id: next-steps
title: Next Steps
sidebar_position: 7
---

# Next Steps

You've covered everything from why to switch to intermediate daily-use patterns. Here's where to go deeper.

---

## Official Ghostty resources

| Resource | What's there |
|---|---|
| [ghostty.org](https://ghostty.org) | Main site, download links, announcements |
| [ghostty.org/docs](https://ghostty.org/docs) | Official documentation |
| [ghostty.org/docs/config/reference](https://ghostty.org/docs/config/reference) | Every config option documented |
| [ghostty.org/docs/config/keybind](https://ghostty.org/docs/config/keybind) | Full keybinding documentation |
| [ghostty.org/docs/about](https://ghostty.org/docs/about) | Architecture overview |
| [github.com/ghostty-org/ghostty](https://github.com/ghostty-org/ghostty) | Source code, issues, discussions |

---

## Mitchell Hashimoto's writing

Mitchell writes about Ghostty's design decisions and roadmap. These are worth reading if you want to understand the *why* behind the choices:

- [Ghostty 👻](https://mitchellh.com/ghostty) — the original announcement post, covering the motivation and design philosophy
- [Libghostty Is Coming](https://mitchellh.com/writing/libghostty-is-coming) — the architectural evolution toward a shared terminal core

---

## Tools that pair well with Ghostty

Now that you have a great terminal, these tools will make your full workflow shine:

| Tool | What it does | Install |
|---|---|---|
| [Starship](https://starship.rs) | Fast, customizable cross-shell prompt | `brew install starship` |
| [Zoxide](https://github.com/ajeetdsouza/zoxide) | Smarter `cd` — jump to any directory by fragment | `brew install zoxide` |
| [fzf](https://github.com/junegunn/fzf) | Fuzzy finder for files, history, anything | `brew install fzf` |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | Blazing fast `grep` | `brew install ripgrep` |
| [fd](https://github.com/sharkdp/fd) | Better `find` | `brew install fd` |
| [eza](https://github.com/eza-community/eza) | Modern `ls` with color and icons | `brew install eza` |
| [bat](https://github.com/sharkdp/bat) | `cat` with syntax highlighting | `brew install bat` |
| [yazi](https://github.com/sxyazi/yazi) | Terminal file manager with Kitty image previews | `brew install yazi` |
| [lazygit](https://github.com/jesseduffield/lazygit) | Terminal UI for git | `brew install lazygit` |
| [delta](https://github.com/dandavison/delta) | Beautiful git diff pager with OSC 8 links | `brew install git-delta` |

---

## Shell improvements

### Zsh frameworks and plugins

If you use zsh:

- **[Oh My Zsh](https://ohmyz.sh/)** — the classic framework, hundreds of plugins
- **[Zinit](https://github.com/zdharma-continuum/zinit)** — fast plugin manager, loads plugins lazily
- **[zsh-autosuggestions](https://github.com/zsh-users/zsh-autosuggestions)** — fish-style suggestions as you type
- **[zsh-syntax-highlighting](https://github.com/zsh-users/zsh-syntax-highlighting)** — live syntax highlighting in the prompt

### Fish shell

If you haven't tried [Fish](https://fishshell.com/), it works beautifully with Ghostty and has autosuggestions and syntax highlighting built in with zero configuration.

---

## Following Ghostty development

Ghostty is actively developed. To stay current:

- Watch the [GitHub releases](https://github.com/ghostty-org/ghostty/releases)
- Follow `@mitchellh` for major announcements
- Check the [GitHub discussions](https://github.com/ghostty-org/ghostty/discussions) for community tips and feature requests

The project moves fast — features mentioned as missing in this guide may already be available by the time you read it.

---

## Contributing

Ghostty is open source and welcomes contributions:

- Bug reports: [github.com/ghostty-org/ghostty/issues](https://github.com/ghostty-org/ghostty/issues)
- Theme submissions: `themes/` directory in the repo
- Code contributions: see `CONTRIBUTING.md` in the repo (Zig knowledge helpful but not required for docs, themes, and testing)

---

That's the guide. You now know more about terminal emulators than most developers ever will. Go build something.

---

*Sources used in this guide:*
- [Ghostty official documentation](https://ghostty.org/docs)
- [Mitchell Hashimoto — Ghostty 👻](https://mitchellh.com/ghostty)
- [Mitchell Hashimoto — Libghostty Is Coming](https://mitchellh.com/writing/libghostty-is-coming)
- [Ghostty vs iTerm2 — Soloterm 2026](https://soloterm.com/ghostty-vs-iterm)
- [Best Terminal Emulators 2026 — DevToolReviews](https://www.devtoolreviews.com/reviews/best-terminal-emulators-2026)
- [Modern Terminal Emulators: Ghostty vs iTerm2 — Medium](https://medium.com/@artemkhrenov/modern-terminal-emulators-ghostty-vs-iterm2-3cd5e55a8d24)
