"""
Génère public/og-image.jpg (1200x630) — image de partage réseaux sociaux.
Usage: python3 scripts/generate_og_image.py
Ce script n'est pas utilisé au build ; il a servi une seule fois à produire l'image.
Vous pouvez remplacer public/og-image.jpg par votre propre visuel (photo du magasin, etc.).
"""
from PIL import Image, ImageDraw, ImageFont
import math
import os

W, H = 1200, 630
NAVY = (26, 42, 58)
NAVY_DARK = (13, 21, 30)
ORANGE = (232, 106, 26)
WHITE = (255, 255, 255)

img = Image.new("RGB", (W, H), NAVY)
draw = ImageDraw.Draw(img)

# Dégradé vertical simple navy -> navy foncé
for y in range(H):
    t = y / H
    r = int(NAVY[0] + (NAVY_DARK[0] - NAVY[0]) * t)
    g = int(NAVY[1] + (NAVY_DARK[1] - NAVY[1]) * t)
    b = int(NAVY[2] + (NAVY_DARK[2] - NAVY[2]) * t)
    draw.line([(0, y), (W, y)], fill=(r, g, b))

# Grand pneu décoratif (cercles concentriques) à droite
cx, cy = 950, 315
for radius, width, color in [
    (230, 10, ORANGE),
    (150, 8, WHITE),
    (60, 0, ORANGE),
]:
    if width > 0:
        draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], outline=color, width=width)
    else:
        draw.ellipse([cx - radius, cy - radius, cx + radius, cy + radius], fill=color)

# "Rayons" du pneu
for angle_deg in range(0, 360, 45):
    angle = math.radians(angle_deg)
    x1 = cx + 60 * math.cos(angle)
    y1 = cy + 60 * math.sin(angle)
    x2 = cx + 150 * math.cos(angle)
    y2 = cy + 150 * math.sin(angle)
    draw.line([(x1, y1), (x2, y2)], fill=WHITE, width=6)

FONT_DIR = "/usr/share/fonts/truetype/liberation"
title_font = ImageFont.truetype(os.path.join(FONT_DIR, "LiberationSans-Bold.ttf"), 78)
subtitle_font = ImageFont.truetype(os.path.join(FONT_DIR, "LiberationSans-Regular.ttf"), 34)
eyebrow_font = ImageFont.truetype(os.path.join(FONT_DIR, "LiberationSans-Bold.ttf"), 26)

margin_x = 90
draw.text((margin_x, 210), "GARAGE & CENTRE PNEUMATIQUE", font=eyebrow_font, fill=ORANGE)
draw.text((margin_x, 250), "Le Mois Du", font=title_font, fill=WHITE)
draw.text((margin_x, 335), "Pneu", font=title_font, fill=ORANGE)
draw.text((margin_x, 440), "Montage · Équilibrage · Géométrie · Vente de pneus", font=subtitle_font, fill=(255, 255, 255))

out_path = os.path.join(os.path.dirname(__file__), "..", "public", "og-image.jpg")
img.save(out_path, "JPEG", quality=88)
print("OK ->", out_path)
