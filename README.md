# HedronFundraiser

Static GitHub Pages site for the Hedron Hackerspace fundraiser.

The homepage now renders a live item catalog from a single data file. Add a new fundraiser item by copying an object in `items.js`, and add a photo later by placing the image in an `images` folder and setting that item's `image` field.

Each item object only needs notes and an optional image path.

Recommended workflow:

1. Edit `items.js` to add, remove, or update fundraiser items.
2. Put item photos in `images/` with descriptive filenames.
3. Set the matching `image` path for each item when the photo is ready.
4. Open `index.html` to preview the catalog layout.
