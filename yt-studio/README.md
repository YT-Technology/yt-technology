# YT Studio
Browser-based video editor prototype by YT Technology.

## Current V0.1
- Responsive Arabic interface for desktop and mobile.
- Local media import for video, audio, and images.
- Video preview and playback controls.
- Timeline lanes for video, audio, and titles.
- Select, trim, split, and delete video clips.
- Simple title overlay.
- MP4 export of the selected video segment using FFmpeg.wasm (loaded on first export).
- Export project metadata as JSON.

## Run
Open `index.html` through a local static server or GitHub Pages. The export engine is fetched from unpkg on first export, so internet access is required for that step. Media is processed in the browser; files are not uploaded to an application server.

## Current limitations
V0.1 exports one selected video segment at a time. Multi-clip rendering, audio mixing, transitions, keyframes, persistent media storage, and full project re-import are planned for later releases.
