# Phantom Phisher Guardian - Extension Icons

## Icon Generation Instructions

Since we can't generate PNG images directly, you'll need to create icons manually.

### Option 1: Use an Icon Generator (Recommended)

1. Visit: https://www.favicon-generator.org/
2. Upload a ghost emoji screenshot (👻) or design
3. Generate icons at these sizes: 16x16, 48x48, 128x128
4. Save to `c:\Spooky\phantom-phisher\extension\icons\` as:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

### Option 2: Use Placeholder Icons Temporarily

For quick testing, you can use emoji as icons:

1. Take screenshots of the 👻 emoji at different sizes
2. Save as PNG files in the icons folder
3. Replace with professional icons later

### Option 3: Design in Figma/Canva

Create a purple ghost icon with:

- Purple gradient background (#667eea to #764ba2)
- White ghost emoji or shape
- Orange accent (warning theme)
- Export at 16x16, 48x48, 128x128

---

## Quick Test Without Icons

If you want to test immediately without icons:

1. Remove the icon references from `manifest.json`:
   - Delete the `"action"."default_icon"` object
   - Delete the `"icons"` object
2. Extension will use default Chrome icon
3. Add real icons before demo/submission

---

## Recommended Icon Design

**Color Scheme:**

- Background: Purple gradient (#667eea → #764ba2)
- Ghost: White with slight glow
- Accent: Orange (#f97316) for warning theme

**Style:**

- Friendly but spooky ghost
- Modern, minimal design
- Clear at small sizes (16x16)
- Halloween theme
