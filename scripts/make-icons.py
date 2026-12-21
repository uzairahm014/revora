#!/usr/bin/env python3
"""Draw the Revora app icons (PNG + ICO) with no third-party libraries.

Run from revora/:  python scripts/make-icons.py
Outputs: assets/icons/icon-512.png, icon-192.png, icon-180.png, icon-1024.png, icon.ico
"""
import math
import os
import struct
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "icons")


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def smoothstep(edge0, edge1, x):
    if edge0 == edge1:
        return 0.0 if x < edge0 else 1.0
    t = clamp((x - edge0) / (edge1 - edge0))
    return t * t * (3.0 - 2.0 * t)


def mix(a, b, t):
    return a + (b - a) * t


def rounded_rect_sdf(x, y, half, radius):
    """Signed distance from (x, y) to a rounded square centred at 0 with half-size `half`."""
    qx = abs(x) - (half - radius)
    qy = abs(y) - (half - radius)
    ax = max(qx, 0.0)
    ay = max(qy, 0.0)
    return math.hypot(ax, ay) + min(max(qx, qy), 0.0) - radius


def spark_value(x, y, radius):
    """Astroid-style four-point spark: |x/r|^0.5 + |y/r|^0.5 <= 1."""
    ax = abs(x) / radius
    ay = abs(y) / radius
    if ax > 1.0 or ay > 1.0:
        return 2.0
    return math.sqrt(ax) + math.sqrt(ay) - 1.0


def render(size, maskable=False):
    """Return RGBA bytes for one icon size, supersampled 3x3 (2x2 for 1024)."""
    ss = 2 if size >= 1024 else 3
    pixels = bytearray(size * size * 4)
    half = 0.5 - (0.085 if maskable else 0.0)  # maskable keeps art inside the safe zone
    radius = 0.225
    # Spark geometry as a fraction of the icon width.
    s_radius = 0.30 * half
    s_cx, s_cy = 0.0, 0.012
    small_r = 0.105 * half
    small_cx, small_cy = 0.315 * half, -0.325 * half
    dot_r = 0.030 * half
    dot_cx, dot_cy = -0.36 * half, 0.33 * half

    # Colours (sRGB 0-255).
    bg_top = (28, 43, 34)
    bg_bot = (13, 19, 16)
    lime = (200, 246, 90)
    lime_bright = (222, 255, 138)
    coral = (255, 122, 89)
    paper = (245, 242, 233)

    idx = 0
    for py in range(size):
        for px in range(size):
            acc_bg = 0.0
            acc_spark = 0.0
            acc_small = 0.0
            acc_dot = 0.0
            for sy in range(ss):
                for sx in range(ss):
                    x = ((px + (sx + 0.5) / ss) / size - 0.5) * 2.0
                    y = ((py + (sy + 0.5) / ss) / size - 0.5) * 2.0
                    # Background rounded square.
                    d = rounded_rect_sdf(x, y, half, radius)
                    acc_bg += 1.0 - smoothstep(-0.004, 0.004, d)
                    # Main spark (astroid).
                    v = spark_value(x - s_cx, y - s_cy, s_radius)
                    acc_spark += 1.0 - smoothstep(-0.012, 0.012, v * 1.35)
                    # Small secondary spark.
                    v2 = spark_value(x - small_cx, y - small_cy, small_r)
                    acc_small += 1.0 - smoothstep(-0.02, 0.02, v2 * 1.6)
                    # Coral dot.
                    dd = math.hypot(x - dot_cx, y - dot_cy) - dot_r
                    acc_dot += 1.0 - smoothstep(-0.006, 0.006, dd)
            n = ss * ss
            a_bg = acc_bg / n
            a_sp = acc_spark / n
            a_sm = acc_small / n
            a_dt = acc_dot / n
            ty = py / max(1, size - 1)
            br = mix(bg_top[0], bg_bot[0], ty)
            bg = mix(bg_top[1], bg_bot[1], ty)
            bb = mix(bg_top[2], bg_bot[2], ty)
            # Soft lime glow behind the spark.
            glow = max(0.0, 1.0 - math.hypot(px / size - 0.5, py / size - 0.47) / 0.46)
            glow = glow * glow * 0.10
            bg = mix(br, lime[0], glow)
            bg = mix(bg, lime[1], glow)
            bb = mix(bb, lime[2], glow)
            # Layer small spark, main spark, dot over the background.
            r, g, b = bg, bg, bb
            r = mix(r, lime_bright[0], a_sm * a_bg)
            g = mix(g, lime_bright[1], a_sm * a_bg)
            b = mix(b, lime_bright[2], a_sm * a_bg)
            r = mix(r, lime[0], a_sp * a_bg)
            g = mix(g, lime[1], a_sp * a_bg)
            b = mix(b, lime[2], a_sp * a_bg)
            r = mix(r, coral[0], a_dt * a_bg)
            g = mix(g, coral[1], a_dt * a_bg)
            b = mix(b, coral[2], a_dt * a_bg)
            # Unmasked area is transparent (or the paper colour for maskable icons).
            if maskable:
                r = mix(paper[0], r, a_bg)
                g = mix(paper[1], g, a_bg)
                b = mix(paper[2], b, a_bg)
                alpha = 255
            else:
                alpha = int(round(255 * a_bg))
            pixels[idx] = int(round(clamp(r, 0, 255)))
            pixels[idx + 1] = int(round(clamp(g, 0, 255)))
            pixels[idx + 2] = int(round(clamp(b, 0, 255)))
            pixels[idx + 3] = alpha
            idx += 4
    return bytes(pixels)


def write_png(path, size, rgba):
    def chunk(tag, data):
        c = struct.pack(">I", len(data)) + tag + data
        return c + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    raw = bytearray()
    stride = size * 4
    for y in range(size):
        raw.append(0)
        raw.extend(rgba[y * stride:(y + 1) * stride])
    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)
    return png


def write_ico(path, png_256):
    # ICO container with one 256x256 PNG image (width/height 0 means 256).
    header = struct.pack("<HHH", 0, 1, 1)
    entry = struct.pack("<BBBBHHII", 0, 0, 0, 0, 1, 32, len(png_256), 6 + 16)
    with open(path, "wb") as f:
        f.write(header + entry + png_256)


def main():
    os.makedirs(OUT, exist_ok=True)
    plan = [
        ("icon-192.png", 192, False),
        ("icon-180.png", 180, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
        ("icon-1024.png", 1024, False),
    ]
    png256 = None
    for name, size, maskable in plan:
        rgba = render(size, maskable)
        data = write_png(os.path.join(OUT, name), size, rgba)
        if size == 256:
            png256 = data
        print(f"wrote {name} ({size}x{size}, {len(data)} bytes)")
    # 256x256 PNG for the Windows .ico
    rgba256 = render(256, False)
    png256 = write_png(os.path.join(OUT, "icon-256.png"), 256, rgba256)
    write_ico(os.path.join(OUT, "icon.ico"), png256)
    print("wrote icon-256.png and icon.ico")


if __name__ == "__main__":
    main()
