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


## AI Director (new project workflow)
The UI offers AI Director and Manual Editor when creating a project. AI Director accepts a natural-language brief and an optional raw video, then sends them to a secure backend endpoint configured by the user.

### Backend contract
- HTTP POST multipart/form-data
- Fields: `prompt`, `project_name`, `mode` (`generate_from_prompt` or `edit_raw_video`), optional `video`
- Response JSON should include either `edit_plan` (structured plan) or `rendered_video_url` (finished output URL).

**Important:** GitHub Pages is static hosting and does not run AI models or protect provider secrets. Real AI video generation/editing requires a separate secure backend and a video-capable AI provider. Never place provider API keys in browser JavaScript. The current AI Director UI is the workflow and integration point; it does not claim AI editing is active until a backend is connected.
