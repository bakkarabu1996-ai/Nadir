#!/usr/bin/env python3
"""Render Hushwork channel art: profile picture, banner, and video-1 thumbnail.
Usage: build_art.py OUT_DIR"""
import os, sys
from PIL import Image, ImageDraw
from build_video import SLATE, SAGE, CREAM, AMBER, SERIF, SANS, SANS_B, font, hush_icon

out = sys.argv[1]
os.makedirs(out, exist_ok=True)

# Profile picture 800x800
im = Image.new("RGB", (800, 800), SLATE)
d = ImageDraw.Draw(im)
d.ellipse([90, 90, 710, 710], fill=SAGE)
hush_icon(d, 400, 310, 150, SLATE, width=26)
im.save(os.path.join(out, "profile-800.png"))

# Banner 2560x1440 (text kept inside the 1546x423 centre safe area)
im = Image.new("RGB", (2560, 1440), SLATE)
d = ImageDraw.Draw(im)
f1, f2 = font(SERIF, 150), font(SANS, 52)
t1, t2 = "Hushwork", "Faceless YouTube, minus the hype  ·  New videos Tue & Fri"
w1 = d.textlength(t1, font=f1)
w2 = d.textlength(t2, font=f2)
hush_icon(d, 1280 - w1 / 2 - 90, 640, 40, SAGE, width=10)
d.text((1280 - w1 / 2, 560), t1, font=f1, fill=CREAM)
d.text((1280 - w2 / 2, 770), t2, font=f2, fill=SAGE)
d.ellipse([1280 + w1 / 2 + 20, 600, 1280 + w1 / 2 + 50, 630], fill=AMBER)
im.save(os.path.join(out, "banner-2560x1440.png"))

# Thumbnail for video 1: 1280x720
im = Image.new("RGB", (1280, 720), SLATE)
d = ImageDraw.Draw(im)
d.text((110, 40), "0", font=font(SERIF, 520), fill=AMBER)
d.text((500, 250), "subscribers.", font=font(SERIF, 96), fill=CREAM)
d.text((505, 380), "Day 1.", font=font(SANS_B, 72), fill=SAGE)
hush_icon(d, 1170, 90, 36, SAGE, width=8)
im.save(os.path.join(out, "thumbnail-01.png"))
print("art done")
