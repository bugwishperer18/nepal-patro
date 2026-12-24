"""Makes favicon.ico from build/icon.png. The share picture is drawn by scripts/art/share.mjs."""
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]

icon = Image.open(ROOT / "build" / "icon.png").convert("RGBA")
icon.save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
