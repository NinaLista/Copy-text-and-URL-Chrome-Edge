# Icon Files Required

The extension manifest references three icon files that you'll need to create or add:

- `icon16.png` - 16x16 pixels (used in toolbar)
- `icon48.png` - 48x48 pixels (used in extension management)
- `icon128.png` - 128x128 pixels (used in Chrome Web Store)

## Option 1: Create Simple Icons
Create simple PNG icons with any image editor or online tool. The icons can be:
- A simple "H" for "Highlight"
- A document/clipboard icon
- A text selection icon
- Any simple design you prefer

## Option 2: Temporary Placeholder
You can temporarily create simple colored squares as PNG files, or:
1. Remove the icon references from `manifest.json` temporarily
2. The extension will still work, just without custom icons

## Option 3: Use Online Icon Generators
- Search for "favicon generator" or "icon generator"
- Create 16x16, 48x48, and 128x128 versions
- Save as PNG files

The extension will work without icons, but Chrome will show a default placeholder icon.
