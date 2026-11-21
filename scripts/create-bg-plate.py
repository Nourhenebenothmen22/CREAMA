from PIL import Image, ImageFilter

im = Image.open("public/images/scenes/split-cup-crema.jpg").convert("RGB")
w, h = im.size

# In split-cup-crema.jpg, the outer sides (x < 150 and x > 870) are the dark atmospheric background table and coffee beans.
# We can create a deep background plate by taking the lighting and surface texture:
bg = im.copy()
# Heavily blur the center cup region to create a soft, cinematic table depth behind the floating halves
blur_bg = bg.filter(ImageFilter.GaussianBlur(radius=30))

# We also blend with CREMA's deep espresso gradient (#250F0C)
espresso_overlay = Image.new("RGB", (w, h), (37, 15, 12))
# Composite with soft ambient lighting
final_bg = Image.blend(blur_bg, espresso_overlay, 0.45)
final_bg.save("public/images/scenes/cinematic-bg.jpg", quality=95)
print("Saved cinematic-bg.jpg")
