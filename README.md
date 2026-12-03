# To My Lovey Evanie ♡ — Public GitHub Pages Edition

This public edition preserves **Summer Paradise (feat. Taka from ONE OK ROCK)** by Simple Plan through the official YouTube upload from Warner Music Japan. The copyrighted MP3 recording is not copied into or redistributed by this repository.

## Our song

- Official music video: https://www.youtube.com/watch?v=QBmTGlUmgpg
- Publisher/channel: Warner Music Japan (verified official upload).
- The music button opens an embedded YouTube player only after the visitor asks to open it. Playback is user-initiated; the website does not autoplay the song.
- A direct YouTube link is provided as a fallback. This is useful if the embedded player cannot access the visitor's signed-in YouTube Premium session because of browser sign-in or third-party-cookie restrictions.
- YouTube Premium removes YouTube-served ads for eligible playback when the viewer is signed in to the Premium account. We cannot guarantee that every embedded-browser configuration will recognize the Premium session; opening the official video directly in YouTube is the best fallback. YouTube may still display creator-integrated sponsorships or other content within the video itself.
- No Spotify, Moonlight substitute, or commercial MP3 is bundled in this public edition.

## Contents

- `index.html`, `styles.css`, `script.js`: complete website.
- `assets/photos/`: all 11 supplied photographs.
- `assets/icons/`: decorative flower icon.
- `manifest.json`, `service-worker.js`: PWA/offline support for the website and local photographs.
- `.nojekyll`: GitHub Pages helper file.

## GitHub Pages setup

1. Extract this ZIP.
2. Upload the **contents** of the extracted folder to the repository root. `index.html` must be at the root, not inside another enclosing folder.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/(root)`, then save.
6. Open the HTTPS URL GitHub Pages displays.
7. Visit the site online once and wait for the service worker to cache the core files and photographs.

## Offline behaviour

The page, local styles/scripts, and photographs can be cached for later offline visits after the first successful online load. YouTube playback requires an internet connection and cannot be cached for offline music playback. Facebook and Messenger destinations also require connectivity.

## Local testing

Run `py -m http.server 8000` from this folder and visit `http://localhost:8000`. Service workers require localhost or HTTPS, not `file://`.

## Privacy and copyright

The YouTube video remains hosted by Warner Music Japan. This website embeds the official upload rather than reproducing or redistributing the song file. The public GitHub repository and its 11 photographs are visible to anyone.

The website does not collect responses, use analytics, or add its own advertisements. YouTube remains responsible for its player, playback rules, and any advertising displayed by YouTube.
