from PIL import Image, ImageDraw, ImageFilter

im = Image.open("public/images/scenes/split-cup-crema.jpg").convert("RGB")
w, h = im.size

# The cup is roughly:
# Top rim: y=190, x from 300 to 730
# Handle left: x from 230 to 340, y from 210 to 330
# Handle right: x from 690 to 800, y from 210 to 330
# Cup body: tapering down to y=390, x from 370 to 650
# Saucer: ellipse from x=270 to 760, y from 390 to 455
# Liquid splash arcs & floating beans around it.
print("Cup geometry mapped.")
