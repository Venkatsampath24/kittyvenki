# kittyvenki

Venki & Kitty Anniversary Surprise

A romantic first wedding anniversary React website for Venki and Kitty.

## Highlights

- Fullscreen animated hero with floating hearts, confetti, fireworks, and typing text
- Live love counter from `06.05.2025`
- Folder-based photo gallery with lightbox preview
- Love letter, two-song music playlist, timeline, reasons cards, memory slideshow, and final promise popup
- Mobile responsive glassmorphism design
- Built with React, Vite, Tailwind CSS, Framer Motion, and React Icons

## Run Locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## Add Photos

Drop photos into:

```text
src/assets/gallery/
```

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`.

The gallery updates automatically because `src/data/gallery.js` uses Vite folder imports.

## Music

The two anniversary songs live in:

```text
public/music/anniversary-song-1.mpeg
public/music/anniversary-song-2.mpeg
```

The app plays song 1, automatically continues to song 2, and loops the playlist.

## Personalize

- Main couple details live in `src/data/anniversaryData.js`
- Gallery loading lives in `src/data/gallery.js`
- The music playlist logic lives in `src/hooks/useAmbientMusic.js`
- Visual styling lives in `src/styles/theme.css`

## Deploy

This project is Vercel-ready:

1. Push the project to GitHub.
2. Import it into Vercel.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
