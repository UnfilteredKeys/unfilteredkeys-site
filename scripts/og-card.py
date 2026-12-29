"""Exports scripts/og-card.html to public/og-card-olive.png at exactly 1200x630.
Checks that the brand fonts loaded and that every text line sits inside the
centre 630px square, so square crops keep all of the copy."""
import asyncio, json, sys
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "public" / "og-card-olive.png"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        await page.goto((ROOT / "scripts" / "og-card.html").as_uri())
        info = await page.evaluate("""async () => {
          await document.fonts.ready;
          const fonts = ['italic 600 44px Lora', '700 82px Lora', '500 27px Outfit', '400 25px Outfit'].map(f => [f, document.fonts.check(f)]);
          const loaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.style + ' ' + f.weight);
          const boxes = [...document.querySelectorAll('.lockup, .powered, .ids')].map(el => {
            const r = el.getBoundingClientRect();
            return { text: el.innerText.replace(/\\s+/g, ' '), left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), clipped: el.scrollWidth > el.clientWidth + 1 };
          });
          return { fonts, loaded, boxes, overflow: document.documentElement.scrollWidth > 1200 || document.documentElement.scrollHeight > 630 };
        }""")
        print(json.dumps(info, indent=1))
        bad_fonts = [f for f, ok in info["fonts"] if not ok] or len(info["loaded"]) < 4
        outside = [b for b in info["boxes"] if b["left"] < 285 or b["right"] > 915 or b["top"] < 60 or b["bottom"] > 570 or b["clipped"]]
        if bad_fonts or outside or info["overflow"]:
            print("PROBLEM", bad_fonts, outside, info["overflow"]); sys.exit(1)
        await page.screenshot(path=str(OUT), clip={"x": 0, "y": 0, "width": 1200, "height": 630})
        await browser.close()
        print("wrote", OUT)

asyncio.run(main())
