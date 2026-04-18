---
id: rendering-pipeline
title: Rendering Pipeline
sidebar_position: 1
---

# Rendering Pipeline

This is the most important difference between Ghostty and iTerm2. Everything else — features, configuration, ecosystem — is secondary to whether your terminal feels fast.

---

## iTerm2's rendering history

iTerm2 was originally written in Objective-C using Apple's standard `NSTextView` and Core Graphics drawing APIs. For most of its history, this meant **CPU-based rendering**: every character, color, and cursor update was drawn by the CPU and composited by the OS.

In 2019, iTerm2 added a **Metal renderer** to improve GPU utilization. This was a meaningful improvement — but it was a retrofit. The Metal layer was added *on top of* the existing architecture:

```
Key press
  → Objective-C event handling
    → Legacy PTY read loop
      → Core Text / Core Graphics font shaping
        → Metal rendering layer
          → Display
```

The result: Metal reduces CPU load and improves frame rate, but the pipeline still passes through multiple abstraction layers that were never designed for GPU-first operation. The font shaping and glyph rasterization still happen on the CPU in many code paths.

---

## Ghostty's rendering architecture

Ghostty was designed from scratch with GPU rendering as a first-class requirement. It's written in **Zig** — a modern systems language that gives direct control over memory and threading without a garbage collector.

The architecture per terminal window:

```
Key press
  → Dedicated write thread (PTY write, immediate)
    → Dedicated read thread (PTY read, async)
      → Zig-native font shaping + glyph atlas
        → Dedicated render thread → Metal (macOS) / OpenGL (Linux)
          → Display
```

Three separate threads per terminal means:
- The **write thread** can send keystrokes to the process *immediately*, without waiting for a render cycle.
- The **read thread** processes PTY output independently of rendering.
- The **render thread** draws at the display's refresh rate without blocking I/O.

---

## Measured impact

From 2026 benchmark comparisons across the terminal emulator ecosystem:

| Metric | Ghostty | iTerm2 | Alacritty |
|---|---|---|---|
| Key-to-screen latency | **~2 ms** | ~12 ms | ~3 ms |
| Raw throughput (cat 100K lines) | **~0.7s** | ~2.1s | ~0.8s |
| Render FPS (stress test) | **~407 FPS** | ~90–130 FPS | ~380 FPS |

*Sources: [DevToolReviews 2026](https://www.devtoolreviews.com/reviews/best-terminal-emulators-2026), [Soloterm Ghostty vs iTerm2](https://soloterm.com/ghostty-vs-iterm)*

The ~2 ms latency is the number that matters most for typing feel. iTerm2's ~12 ms is still below the ~25 ms threshold humans consciously perceive as lag — but *subconsciously*, high-frequency typists notice the difference, especially when running heavier processes.

---

## GPU memory efficiency

Ghostty's renderer uses a **glyph atlas** — a GPU texture that caches rasterized glyphs. Once a glyph is rasterized, it's reused from the atlas on every subsequent frame without re-rasterizing. Combined with the dedicated render thread, this means steady-state rendering (typical terminal use) is almost entirely on the GPU, freeing the CPU for your actual work.

iTerm2 does cache glyphs too, but the legacy code paths mean more CPU involvement per frame in complex rendering scenarios (e.g., high-color TUI apps, rapid scrollback).

---

## What this means day-to-day

- **`btop`, `k9s`, `lazydocker`:** Perfectly smooth in Ghostty. Occasional frame drops in iTerm2 at high refresh rates.
- **Fast output (make, cmake, cargo build):** Noticeably snappier scrollback in Ghostty.
- **`tmux` with many panes:** Ghostty handles pane redraws without frame tearing.
- **Typing latency:** Most users notice Ghostty "feels faster" within minutes of switching, even without looking at benchmarks.

---

Next: [libghostty — the architectural bet →](./libghostty-architecture)
