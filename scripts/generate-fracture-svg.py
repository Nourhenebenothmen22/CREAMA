from PIL import Image

im = Image.open("public/images/scenes/split-cup-crema.jpg").convert("RGB")
w, h = im.size

# Sample points between y=180 and y=450 (the cup and saucer height)
# In 1024x576 coordinates
pts = []
for y in range(180, 455, 6):
    best_x = 512
    max_v = 0
    for x in range(480, 550):
        r, g, b = im.getpixel((x, y))
        v = r * 1.4 + g * 1.1 + b * 0.5
        if v > max_v:
            max_v = v
            best_x = x
    pts.append((best_x, y))

# Convert to SVG path
d_parts = [f"M {pts[0][0]} {pts[0][1]}"]
for x, y in pts[1:]:
    d_parts.append(f"L {x} {y}")

svg_d = " ".join(d_parts)
with open("public/images/scenes/fracture-path.txt", "w") as f:
    f.write(svg_d)

print("Generated fracture path:")
print(svg_d[:120] + "...")
