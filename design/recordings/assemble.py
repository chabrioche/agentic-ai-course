"""Make the animation and its last screen: python3 assemble.py <folder> <opencode-name>.gif [<top> <bottom>]"""

import json
import subprocess
import sys
from pathlib import Path

from PIL import Image

COLORS = 64

folder, output = Path(sys.argv[1]), Path(sys.argv[2])
screens = json.loads((folder / "screens.json").read_text())


def screen(name):
    return Image.open(folder / name).convert("RGB")


# The same colors for all the screens, without dithering, so that the text stays sharp.
last = screen(screens[-1][0])
sample = [screen(name) for name, _ in screens[:: max(1, len(screens) // 12)]] + [last]
sheet = Image.new("RGB", (last.width, last.height * len(sample)))
for index, image in enumerate(sample):
    sheet.paste(image, (0, index * image.height))
palette = sheet.quantize(COLORS, Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
# One screen at a time: a long recording does not fit in memory in full colors.
frames = [screen(name).quantize(palette=palette, dither=Image.Dither.NONE) for name, _ in screens]

durations = [round(seconds * 100) * 10 for _, seconds in screens]
frames[0].save(output, save_all=True, append_images=frames[1:], duration=durations, loop=0, optimize=False, disposal=1)
subprocess.run(["gifsicle", "-b", "-O3", str(output)], check=True)
still = last.crop((0, int(sys.argv[3]), last.width, int(sys.argv[4]))) if len(sys.argv) > 4 else last
still.quantize(COLORS, dither=Image.Dither.NONE).save(output.with_suffix(".png"), optimize=True)
