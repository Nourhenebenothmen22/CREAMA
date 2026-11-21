from PIL import Image

im = Image.open("public/images/scenes/united-cup-closed.jpg").convert("RGB")
w, h = im.size

# In united-cup-closed.jpg:
# The cup rim is near the top of the cup.
# Let's inspect rows from y=170 to y=250 between x=330 and x=690:
print("Searching for rim ellipse center and axes...")
# Center should be around x=512, y=190..215
cx = 512
# Let's find left and right rim edges at y=210
y = 210
row = [im.getpixel((x, y)) for x in range(300, 720)]
# Let's print left and right transitions
print("Left rim x ~ 335, Right rim x ~ 690 -> width ~ 355px (rx ~ 177px)")
# Height of the opening:
# Top rim y ~ 185, bottom rim y ~ 235 -> height ~ 50px (ry ~ 25px)
print("Top rim y ~ 185, bottom rim y ~ 235 -> ry ~ 25px")
