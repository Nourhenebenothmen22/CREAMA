from PIL import Image, ImageDraw, ImageFilter
import math

im = Image.open("public/images/scenes/split-cup-crema.jpg").convert("RGBA")
w, h = im.size

# Precise fracture line points based on the reference image
# We can define the organic path fx(y)
# Let's sample the reference image's brightest center points to create a smooth organic spline
raw_fx = {}
for y in range(h):
    best_x = 514
    max_val = 0
    # Center search window between 470 and 550
    for x in range(470, 560):
        r, g, b, _ = im.getpixel((x, y))
        v = r * 1.4 + g * 1.1 + b * 0.5
        if v > max_val:
            max_val = v
            best_x = x
    raw_fx[y] = best_x

# Smooth fx with moving average
fx = {}
window = 15
for y in range(h):
    pts = [raw_fx[min(h-1, max(0, y + dy))] for dy in range(-window, window + 1)]
    fx[y] = sum(pts) // len(pts)

# Create Left Half Image
left_img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
# Create Right Half Image
right_img = Image.new("RGBA", (w, h), (0, 0, 0, 0))

im_pix = im.load()
left_pix = left_img.load()
right_pix = right_img.load()

# We also want to mask out the background table outside the cup for clean translation if needed,
# OR we can keep the half-table / saucer with each half!
# In the reference image, the saucer itself is split in half!
# The left half contains the left cup + left saucer.
# The right half contains the right cup + right saucer.
# That creates a breathtaking cinematic split where the entire vessel and saucer are separated!

for y in range(h):
    split_x = fx[y]
    for x in range(w):
        p = im_pix[x, y]
        # Soft transition width 3px
        if x < split_x - 1:
            left_pix[x, y] = p
        elif x <= split_x + 2:
            # Transition edge
            alpha_left = int(255 * (1.0 - (x - (split_x - 1)) / 3.0))
            alpha_left = max(0, min(255, alpha_left))
            left_pix[x, y] = (p[0], p[1], p[2], alpha_left)
            
            alpha_right = 255 - alpha_left
            right_pix[x, y] = (p[0], p[1], p[2], alpha_right)
        else:
            right_pix[x, y] = p

left_img.save("public/images/scenes/cup-left-half.png", "PNG")
right_img.save("public/images/scenes/cup-right-half.png", "PNG")
print("Saved cup-left-half.png and cup-right-half.png")

# Now let's create the United version by joining them seamlessly:
united = Image.new("RGBA", (w, h))
u_pix = united.load()
# If we shift left half right by +16px and right half left by -16px, they close the 32px fracture!
shift = 16
for y in range(h):
    split_x = fx[y]
    for x in range(w):
        if x < split_x:
            # Sample from left half shifted right
            src_x = max(0, min(w - 1, x - shift))
            u_pix[x, y] = im_pix[src_x, y]
        else:
            # Sample from right half shifted left
            src_x = max(0, min(w - 1, x + shift))
            u_pix[x, y] = im_pix[src_x, y]

# Blend the seam smoothly with slight gaussian blur along the center seam
mask = Image.new("L", (w, h), 0)
mask_draw = ImageDraw.Draw(mask)
for y in range(h):
    mask_draw.rectangle([fx[y] - 8, y, fx[y] + 8, y], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(radius=6))

# Unified version
united_blur = united.filter(ImageFilter.GaussianBlur(radius=2))
united_final = Image.composite(united_blur, united, mask)

# Save united version
united_final.convert("RGB").save("public/images/scenes/united-cup-closed.jpg", quality=95)
print("Saved united-cup-closed.jpg")
