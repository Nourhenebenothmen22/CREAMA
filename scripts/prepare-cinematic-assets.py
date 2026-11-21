import math
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

# Load reference image
ref_path = "public/images/scenes/reference-split-cup.jpg"
ref = Image.open(ref_path).convert("RGBA")
w, h = ref.size

# 1. Color grade reference image towards CREMA palette:
# --espresso: #250F0C (37, 15, 12)
# --chocolate: #491C12 (73, 28, 18)
# --roasted-coffee: #662C18 (102, 44, 24)
# --golden-caramel: #CC975E (204, 151, 94)
# --warm-crema: #DFBB87 (223, 187, 135)
# --milk-foam: #EEDDB7 (238, 221, 183)

def grade_pixel(r, g, b, a):
    # Convert luminance
    lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
    
    # Map luminance smoothly to CREMA brand curve:
    # Low lum -> deep espresso (37, 15, 12)
    # Mid lum -> roasted coffee / golden caramel (160, 95, 45)
    # High lum -> warm crema / milk foam (230, 200, 150)
    if lum < 0.3:
        t = lum / 0.3
        nr = int(37 + t * (102 - 37))
        ng = int(15 + t * (44 - 15))
        nb = int(12 + t * (24 - 12))
    elif lum < 0.7:
        t = (lum - 0.3) / 0.4
        nr = int(102 + t * (204 - 102))
        ng = int(44 + t * (151 - 44))
        nb = int(24 + t * (94 - 24))
    else:
        t = (lum - 0.7) / 0.3
        nr = int(204 + t * (238 - 204))
        ng = int(151 + t * (221 - 151))
        nb = int(94 + t * (183 - 94))
        
    # Blend slightly with original details for texture preservation (70% graded, 30% original desaturated)
    desat = int(lum * 255)
    fr = int(nr * 0.75 + r * 0.25)
    fg = int(ng * 0.75 + g * 0.25)
    fb = int(nb * 0.75 + b * 0.25)
    
    return min(255, max(0, fr)), min(255, max(0, fg)), min(255, max(0, fb)), a

graded = Image.new("RGBA", (w, h))
pixels_in = ref.load()
pixels_out = graded.load()

for y in range(h):
    for x in range(w):
        r, g, b, a = pixels_in[x, y]
        pixels_out[x, y] = grade_pixel(r, g, b, a)

graded.convert("RGB").save("public/images/scenes/split-cup-crema.jpg", quality=95)
print("Saved split-cup-crema.jpg successfully")
