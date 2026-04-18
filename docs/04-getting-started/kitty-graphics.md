---
id: kitty-graphics
title: Kitty Graphics Protocol
sidebar_position: 7
---

# Kitty Graphics Protocol — Inline Images

One of Ghostty's standout features is full support for the [Kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/), which lets terminal applications render images directly in the terminal window — no X11, no external viewer, no escape.

This is something Terminal.app and iTerm2 (with its standard protocol) can't do with modern tooling.

---

## What you can do with it

### File manager with image thumbnails: `yazi`

[Yazi](https://github.com/sxyazi/yazi) is a blazing-fast terminal file manager that shows image previews in a side panel using the Kitty graphics protocol.

```bash
brew install yazi
yazi
```

Navigate to a folder containing images — you'll see full-color previews rendered inline. This transforms file management in the terminal from a text-only experience into something much closer to Finder.

### Images in Neovim: `image.nvim`

[image.nvim](https://github.com/3rd/image.nvim) renders images inside Neovim — inline in Markdown files, in your file tree, wherever. Requires Ghostty (or Kitty) as the terminal.

### View images directly: `timg`

```bash
brew install timg
timg some-photo.jpg
```

`timg` uses the Kitty protocol to render images at full color fidelity. You can view images, GIFs (animated), and even videos in the terminal.

```bash
# View an image
timg ~/Desktop/screenshot.png

# View multiple images in a grid
timg *.jpg

# Play a short video clip
timg demo.mp4
```

### Plots and charts: `gnuplot`, `viu`

Tools like `viu` and certain versions of `gnuplot` output terminal graphics via the Kitty protocol:

```bash
brew install viu
viu photo.jpg    # rendered inline using Kitty protocol
```

---

## How it works (brief)

The Kitty graphics protocol works by encoding image data into terminal escape sequences. The terminal receives these sequences and uses its GPU renderer to composite the image into the correct terminal cell coordinates.

This is fundamentally different from older approaches like sixel graphics (which existed in the 1980s but has limited color depth and resolution) or ASCII art. The Kitty protocol supports:

- Full 32-bit color (RGBA)
- Arbitrary image sizes, scaled to fit cells
- Multiple simultaneous images
- Chunked transfer for large images

---

## Verifying Kitty graphics support

```bash
# Quick test — prints a color gradient if the protocol is working
printf '\e_Ga=q,s=1,v=1,a=d,t=d,f=24;AAAA\e\\\n'
```

If you see a colored block, the protocol is working. If you see escape characters printed as text, your terminal doesn't support it.

---

## Notes for heavy use

- Image rendering uses GPU memory for compositing — not a concern for occasional use, but something to be aware of if you're rendering hundreds of images simultaneously.
- Some tools require additional configuration to detect that they're running inside a Kitty-compatible terminal. Check the tool's documentation for `TERM` or `TERM_PROGRAM` detection.

---

Next: [Intermediate tips →](./intermediate-tips)
