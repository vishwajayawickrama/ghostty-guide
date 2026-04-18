---
id: libghostty-architecture
title: libghostty Architecture
sidebar_position: 2
---

# libghostty — The Architectural Bet

Most terminal emulators are monolithic apps — one codebase that does everything: VT parsing, font shaping, rendering, and UI. Ghostty is moving in a different direction, and it's worth understanding why.

---

## The problem with terminal emulator silos

Every terminal emulator reimplements the same hard things:

- **VT parsing:** Correctly interpreting ANSI escape sequences, control codes, and terminal modes (there are hundreds)
- **Font shaping:** Combining glyphs, handling Unicode clusters, rendering ligatures and Nerd Font icons correctly
- **GPU rendering:** Managing glyph atlases, drawing cells at 60+ FPS

Getting these right is genuinely difficult. Most terminals have subtle bugs in one or more of these areas that persist for years because fixing them requires deep expertise and careful testing.

---

## What libghostty is

Mitchell Hashimoto announced [`libghostty`](https://mitchellh.com/writing/libghostty-is-coming) — an extraction of Ghostty's core into a **C-ABI compatible shared library**:

```
libghostty (C-ABI)
├── VT parser (state machine, fully spec-compliant)
├── Terminal state (scrollback, alternate screen, color state)
├── Font shaping + glyph atlas
└── Renderer (Metal / OpenGL / software)
```

Because it exposes a C ABI, it can be embedded by **any language** — Go, Rust, Python, Swift, JavaScript via WASM, and more. Other projects can build a terminal UI on top of libghostty without reimplementing any of the hard parts.

---

## Why this matters to you as a user

**Short term (now):** You get the benefits of a battle-tested core. Ghostty's VT parsing and font rendering have been under active development and stress-tested by a large community. That means fewer glyph rendering bugs, better Unicode support, and more correct terminal behavior than most alternatives.

**Medium term:** As libghostty matures, you can expect:
- IDE terminal panels (VS Code, Zed, JetBrains) that embed libghostty and get correct rendering "for free"
- Cross-platform terminal components in apps that currently ship broken or minimal terminal emulators
- Potential for a web-based terminal (via WASM) that shares the same rendering core

**Long term:** The terminal ecosystem as a whole improves. Right now, every terminal has slightly different behavior — some don't handle `OSC 8` hyperlinks, some render combining characters wrong, some drop certain control sequences. A shared core breaks this fragmentation.

---

## Contrast with iTerm2

iTerm2 is and will remain a macOS-only application. Its architecture is not designed to be embedded or shared. There is no equivalent to libghostty in the iTerm2 project — the rendering logic, VT parser, and UI are all entangled in Objective-C.

This isn't a criticism — iTerm2's monolithic design is why it can offer deep macOS-specific features that cross-platform tools can't. But it does mean iTerm2's terminal core will never power anything other than iTerm2 itself.

---

## Zig as the implementation language

Ghostty and libghostty are written in [Zig](https://ziglang.org/). For users, this is mostly invisible — but it has a few practical implications:

- **No garbage collector:** Ghostty doesn't have GC pauses that could interrupt rendering mid-frame
- **Comptime (compile-time execution):** Ghostty uses Zig's `comptime` for code generation that produces highly optimized renderer paths
- **C interop:** Zig can call C code and be called from C without FFI overhead, which is how libghostty achieves its C ABI
- **Safety:** Zig has optional safety checks (bounds checking, integer overflow) enabled in debug builds; release builds are fast without them

---

Next: [Native macOS integration →](./native-integration)
