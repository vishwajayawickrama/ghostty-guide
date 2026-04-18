---
id: ghostty-vs-iterm2
title: Ghostty vs iTerm2
sidebar_position: 4
---

# Ghostty vs iTerm2: In-Depth Comparison

iTerm2 has been the gold standard macOS terminal for over a decade. Ghostty is the new challenger — and it's winning on most of the metrics that matter for daily developer work.

This section goes deep. We'll cover:

1. [Rendering pipeline](./rendering-pipeline) — where the speed difference actually comes from
2. [libghostty architecture](./libghostty-architecture) — the long-term technical bet Ghostty is making
3. [Native macOS integration](./native-integration) — what each terminal does with the platform
4. [Configuration philosophy](./configuration-philosophy) — GUI vs plain text
5. [Feature gaps](./feature-gaps) — honest look at what Ghostty still lacks
6. [Decision rubric](./decision-rubric) — pick the right tool in 30 seconds

---

## TL;DR

| Dimension | Ghostty | iTerm2 |
|---|---|---|
| Render throughput | ~3× faster | Baseline |
| Key-to-screen latency | ~2 ms | ~12 ms |
| Render FPS | ~407 | ~90–130 |
| GPU renderer | Metal (purpose-built) | Metal (bolt-on, 2019) |
| Written in | Zig | Objective-C |
| Config style | Plain text file | GUI + plist |
| Kitty graphics protocol | Yes | No |
| Python scripting API | No | Yes |
| tmux integration mode | No | Yes |
| Shell integration marks | Basic | Full |
| macOS-only | No (Linux too) | Yes |

Pick Ghostty for speed + simplicity. Pick iTerm2 for maximum features + scripting. Read on for the full picture.
