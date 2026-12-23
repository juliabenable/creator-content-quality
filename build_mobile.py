"""Builds mobile-options-polished.html from src/mobile-polished.html.
Inlines the example stills as data URIs so the page is one self-contained file.
Run: /opt/homebrew/bin/python3 build_mobile.py
"""
import base64, json, pathlib

root = pathlib.Path(__file__).parent
# key used in the page -> still in src/frames (frame 0 is at 1 second, then 25%, 50%, 75%, 92% of the video)
STILLS = {
    "taylor0": "taylor-0.jpg",
    "summer0": "summer-0.jpg", "summer1": "summer-1.jpg", "summer3": "summer-3.jpg",
    "ezera0": "ezera-0.jpg", "ezera1": "ezera-1.jpg", "ezera4": "ezera-4.jpg",
    "candela0": "candela-0.jpg", "candela2": "candela-2.jpg", "candela3": "candela-3.jpg",
}
img = {}
for key, name in STILLS.items():
    data = (root / "src" / "frames" / name).read_bytes()
    img[key] = "data:image/jpeg;base64," + base64.b64encode(data).decode()

src = (root / "src" / "mobile-polished.html").read_text()
token = "/*{{IMG}}*/{}"
assert token in src, "build token missing"
out = src.replace(token, json.dumps(img))
(root / "mobile-options-polished.html").write_text(out)
print("wrote mobile-options-polished.html", len(out) // 1024, "KB,", len(img), "stills")
