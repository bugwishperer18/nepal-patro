import sys
from pathlib import Path
from PIL import Image

png, out, name, kind = sys.argv[1:5]
out = Path(out)
out.mkdir(exist_ok=True)
image = Image.open(png).convert("RGBA")


def save(picture, suffix="", quality=80):
    picture.save(out / f"{name}{suffix}.webp", quality=quality, alpha_quality=80, method=6)


if kind == "share":
    # Some chat apps skip preview pictures over about 600 KB, so this one has 256 colours.
    image.convert("RGB").quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(out / f"{name}.png", optimize=True)
elif kind == "month":
    # The first 290 units are blank paper, so they are left out.
    save(image.crop((580, 0, 2720, 1200)).resize((1605, 900), Image.LANCZOS), quality=68)
    save(image.crop((800, 0, 2720, 1200)).resize((880, 550), Image.LANCZOS), "-phone", 66)
    save(image.crop((960, 120, 2720, 1200)).resize((352, 216), Image.LANCZOS), "-small", 68)
else:
    save(image)
