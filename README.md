# Snap a piece.

**Unofficial concept by Lakshay Jain.** Not affiliated with or endorsed by Darkins. Design proposal only: no checkout, no login, no tracking. Official shop: https://darkins.in/

One long chocolate bar on foil, light at one end and dark at the other. Snap a piece off, or start with what's in it (almond, paan, coffee, ten in all). The piece breaks, turns over and gets its topping, and you see the real Darkins bar it belongs to, with its notes and ingredients and a link to its page. All 18 bars in the shop's Bar Selection are here.

Bar names, notes, roasts, ingredients and labels are as listed on the shop's product pages on 27 December 2026 (`src/data.js`). Foil colours are my own.

Three.js with my own geometry, shaders and sounds. No photos: every picture in `src/pics` is my own render of this 3D scene, made by `tools/pics.py`; none came from Darkins or anywhere else. Type: Gasoek One and Familjen Grotesk (SIL Open Font License 1.1).

- `src/` is the source. `npm install && npm run build` writes `index.html` and `assets/` to the repo root, which GitHub Pages serves.
- `tools/play.py` uses the whole page with a mouse, finger and keyboard; `tools/check.py` checks load size, frame times and the plain version; `tools/shopcheck.py` compares the bar details with text saved from the shop's pages.
- Add `?still` for the plain version shown for reduced motion or no graphics card, `?3d` to force the 3D.

Contact: jlakshay05@gmail.com
