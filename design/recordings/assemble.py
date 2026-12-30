"""Make the animation and its last screen: python3 assemble.py <folder> <opencode-name>.gif"""

import json
import subprocess
import sys
from pathlib import Path

from PIL import Image

COLORS = 64

folder, output = Path(sys.argv[1]), Path(sys.argv[2])
screens = json.loads((folder / "screens.json").read_text())
images = [Image.open(folder / name).convert("RGB") for name, _ in screens]

# The same colors for all the screens, without dithering, so that the text stays sharp.
sample = images[:: max(1, len(images) // 12)] + [images[-1]]
sheet = Image.new("RGB", (sample[0].width, sample[0].height * len(sample)))
for index, image in enumerate(sample):
    sheet.paste(image, (0, index * image.height))
palette = sheet.quantize(COLORS, Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
frames = [image.quantize(palette=palette, dither=Image.Dither.NONE) for image in images]

durations = [round(seconds * 100) * 10 for _, seconds in screens]
frames[0].save(output, save_all=True, append_images=frames[1:], duration=durations, loop=0, optimize=False, disposal=1)
subprocess.run(["gifsicle", "-b", "-O3", str(output)], check=True)
images[-1].quantize(COLORS, dither=Image.Dither.NONE).save(output.with_suffix(".png"), optimize=True)
