# Amane – Anime Streaming Guide

A personal project I built to help track where to watch anime across different streaming platforms. Gets frustrating constantly googling "is [anime] on Crunchyroll or Netflix?" so I made this.

## What it does

- Browse a curated list of anime titles with platform availability
- Filter by genre, platform, and airing status
- See what's currently trending
- Click any title for more details (episodes, rating, synopsis)

## Stack

- React + TypeScript
- Vite (for fast dev/build)
- Tailwind CSS
- shadcn/ui components

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Notes

Data is currently static (hardcoded in `src/data/animeData.ts`). Planning to hook it up to a real API (probably Jikan/MyAnimeList) at some point, but this works for now.

Tested on Chrome and Firefox. Mobile layout is decent but could use some polish on smaller screens.
