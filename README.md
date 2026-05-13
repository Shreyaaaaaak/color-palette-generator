# 🎨 Chroma — Color Palette Generator

A clean, minimal tool to generate beautiful color palettes from any hex color. Built with vanilla HTML, CSS, and JavaScript — zero dependencies.

https://color-palette-generator-alpha-murex.vercel.app/


## ✨ Features

- **4 palette types** — Complementary, Analogous, Triadic, and Shades
- **Color picker** — click the swatch to pick a color visually
- **Hex input** — type any hex code directly
- **Click to copy** — click any color card to copy its hex to clipboard
- **Smooth animations** — staggered card reveals and hover effects

## 🧠 Color Theory Logic

| Palette | Description |
|---|---|
| Complementary | Colors opposite on the color wheel (180°) |
| Analogous | Colors adjacent on the wheel (±20°, ±40°) |
| Triadic | Three evenly spaced colors (120° apart) |
| Shades | Lightness variations of the base hue |

All calculations are done in HSL color space for perceptually uniform results.

## 🚀 Usage

Just open `index.html` in any browser — no build step, no dependencies.

```bash
git clone https://github.com/your-username/color-palette-generator
cd color-palette-generator
open index.html
```

## 🗂 Project Structure

```
color-palette-generator/
├── index.html   # Markup
├── style.css    # Styles & animations
├── script.js    # Color logic & interactions
└── README.md
```

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, animations, responsive layout
- **Vanilla JS** — HSL ↔ RGB ↔ Hex conversions, DOM manipulation

## 📸 Preview

Enter a hex like `#6C63FF` and instantly get a full palette across four color harmony modes.

---

Made by Shreya
