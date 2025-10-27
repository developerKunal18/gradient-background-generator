# Gradient Background Generator

A tiny, client-side demo for designing and previewing colorful gradient backgrounds.

Features
- Live gradient preview in the app's UI (`index.html`).
- Animated layered page background for a nicer default look.
- Controls for picking colors and seeing the generated CSS.

Quick start
1. Open `index.html` in your browser (no server required).
2. Use the color inputs to change colors; the preview updates in real time.

Files
- `index.html` — main demo page and UI.
- `style.css` — styles for the page and animated background.
- `script.js` — handles user interactions and updates the preview and CSS text.

Customization tips
- To change the animated background speed, edit the animation durations in `style.css` (search for `@keyframes gradientShift` and `highlightMove`).
- The `.gradient-preview` element has its own animated layer to match the page background. You can change its angle or colors by editing the `background` property there.

Troubleshooting
- If the page looks broken after recent edits, open the browser dev tools (F12) and check the console for CSS or JS errors.
- I noted a CSS linter warning produced after a recent edit to `style.css`. If you see unexpected styling, run a quick syntax check or share the file and I can fix it.

Next steps
- Fix the small CSS syntax/lint issue and validate styling across browsers.
- Add an export button to copy the generated CSS to clipboard.
- Optionally add a subtle noise texture as a configurable toggle.

License
MIT — feel free to use and adapt.
