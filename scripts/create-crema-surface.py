from PIL import Image, ImageOps, ImageFilter

im = Image.open("public/images/scenes/hero-crema.jpg").convert("RGB")
w, h = im.size

# Crop a gorgeous 800x800 square from the rich golden swirl area
box = (w//4, h//3, w//4 + 700, h//3 + 700)
crop = im.crop(box)

# Enhance contrast and warm golden tones
crop = ImageOps.autocontrast(crop)

crop.save("public/images/scenes/crema-swirl-surface.jpg", quality=95)
print("Saved crema-swirl-surface.jpg successfully")
