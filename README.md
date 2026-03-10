# Simple Diagram Dashboard

## Setup Instructions

1. **Install dependencies:**
   `npm install`

2. **Run the local development server:**
   `npm run dev`

3. **Open application:**
   Navigate to `http://localhost:5173` in your browser.

## Features Met
- **Upload:** Used `react-dropzone` with drag n drop features, current file display, and image replacements.
- **Viewing:** Integrated `react-zoom-pan-pinch` for Zoom/View functionalities without complicated CSS math.
- **Responsiveness Layout:** Clean 2 Column split mapping to a vertical stack for mobile.
- **Bonus Feature (Highlighting):** Mapping percentage-based mock boxes (`services/api.js`) as `absolute` overlays atop the generated diagram inside the context of `TransformComponent`. Zooming works flawlessly on the highlighted boxes.
