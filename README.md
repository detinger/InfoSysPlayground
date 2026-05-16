# Information Systems Playground

Information Systems Playground is an interactive learning application for exploring a map of business information systems, modules, and applications. The app renders large SVG diagrams, lets users pan and zoom through the structure, and opens a contextual side panel with descriptions, examples, popular solutions, and a self-check quiz for selected nodes.

The interface content is primarily in Croatian because the source material and diagrams describe poslovni informacijski sustavi (PIS).

## Table of Contents

- [What This App Does](#what-this-app-does)
- [Current Feature Set](#current-feature-set)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Runtime Data and Assets](#runtime-data-and-assets)
- [Local Development](#local-development)
- [Available Scripts](#available-scripts)
- [Build Output](#build-output)
- [Netlify Deployment](#netlify-deployment)
- [How SVG Exploration Works](#how-svg-exploration-works)
- [How Content Is Matched](#how-content-is-matched)
- [Editing the Diagrams](#editing-the-diagrams)
- [Editing the Learning Content](#editing-the-learning-content)
- [Styling Notes](#styling-notes)
- [Accessibility and UX Notes](#accessibility-and-ux-notes)
- [Security Notes](#security-notes)
- [Troubleshooting](#troubleshooting)
- [Maintenance Checklist](#maintenance-checklist)
- [Source Attribution](#source-attribution)

## What This App Does

The application displays an SVG map of business information systems. Users can:

- inspect the high-level PIS map
- switch to a detailed map with all functions
- click information system, module, and application nodes
- automatically zoom into the selected node
- read generated or extracted contextual content in a side panel
- review common software/application examples
- read a short case-study style example
- complete a short quiz for self-assessment

The app is a static frontend. There is no backend, database, authentication, server rendering, or API call required at runtime.

## Current Feature Set

- Full-screen interactive SVG canvas
- Pan and zoom with `react-zoom-pan-pinch`
- Toolbar controls:
  - zoom in
  - zoom out
  - reset view
  - toggle between overview and detailed SVG
- Click-to-focus behavior:
  - IPS nodes zoom less
  - module nodes zoom more
  - application/entity nodes zoom the most
- Drag-aware background behavior:
  - a true click on the background closes the panel and resets the view
  - dragging the canvas does not trigger reset
- Animated right-side panel with `framer-motion`
- Module/application detail view
- HTML content rendering for nodes that have extracted content
- Generated fallback content via `src/contentGenerator.js`
- Self-assessment quiz component
- Croatian UI labels and source citation in the interface

## Tech Stack

Core frontend:

- React 19
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React
- React Zoom Pan Pinch

Build and quality:

- ESLint
- Vite build pipeline
- Netlify static deploy configuration

## Project Structure

```text
.
├── index.html
├── netlify.toml
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── README.md
├── public
│   ├── favicon.svg
│   ├── poslovne_funkcije.svg
│   └── poslovne_funkcije_ALL.svg
└── src
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data.json
    ├── contentGenerator.js
    └── components
        ├── ModuleView.jsx
        └── Quiz.jsx
```

### Important Files

`src/App.jsx`

Main application shell. It loads SVG files from `public`, handles SVG click delegation, zoom behavior, panel state, canvas reset behavior, and the global layout.

`src/components/ModuleView.jsx`

Right-side detail panel content. It renders node title, extracted HTML content or generated fallback content, popular solutions, case-study content, and quiz.

`src/components/Quiz.jsx`

Self-assessment quiz UI with question progression, answer feedback, scoring, and retry behavior.

`src/data.json`

Hierarchical source data for systems, modules, child nodes, and rich HTML descriptions where available.

`src/contentGenerator.js`

Generates fallback descriptions, examples, application lists, case studies, and quiz questions when a selected node does not have complete extracted content in `data.json`.

`src/index.css`

Tailwind import, typography plugin registration, SVG container behavior, scrollbar styling, Safari backdrop blur fixes, and transform wrapper sizing.

`public/poslovne_funkcije.svg`

High-level/overview SVG diagram.

`public/poslovne_funkcije_ALL.svg`

Detailed SVG diagram used as the default view.

`netlify.toml`

Netlify build and publish configuration.

## Runtime Data and Assets

At runtime, the app fetches SVG files by URL:

```js
fetch(`/${currentSvg}`)
```

The possible values of `currentSvg` are:

```text
poslovne_funkcije_ALL.svg
poslovne_funkcije.svg
```

Because Vite copies everything from `public/` into the build root, these files are available at:

```text
/poslovne_funkcije_ALL.svg
/poslovne_funkcije.svg
```

Do not move these SVG files into `src/` unless you also change the fetch logic in `src/App.jsx`.

## Local Development

### Requirements

Use a modern Node.js version. The Netlify configuration pins Node 22:

```text
NODE_VERSION = 22
```

Recommended local version:

```bash
node --version
npm --version
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173/
```

If that port is occupied, Vite will choose another port.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server with hot module replacement.

```bash
npm run build
```

Creates a production build in `dist/`.

```bash
npm run preview
```

Serves the production build locally after `npm run build`.

```bash
npm run lint
```

Runs ESLint across the project.

## Build Output

Production files are generated into:

```text
dist/
```

The `dist/` folder is intentionally ignored by git because it is generated output. Recreate it at any time:

```bash
npm run build
```

Expected build behavior:

- Vite bundles React application code.
- CSS is extracted/minified.
- Files in `public/` are copied to the build root.
- `index.html` is emitted with references to the compiled JS and CSS.

## Netlify Deployment

This project is ready for Netlify as a static Vite application.

### Configuration

The repository includes `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
```

### Netlify Settings

If configuring manually in the Netlify UI:

```text
Build command: npm run build
Publish directory: dist
Node version: 22
```

### Deploy from Git

1. Push the project to a Git repository.
2. In Netlify, choose "Add new site" -> "Import an existing project".
3. Connect the repository.
4. Netlify should detect the settings from `netlify.toml`.
5. Deploy.

### Deploy with Netlify CLI

Install the CLI if needed:

```bash
npm install -g netlify-cli
```

Build locally:

```bash
npm run build
```

Deploy a draft:

```bash
netlify deploy --dir=dist
```

Deploy to production:

```bash
netlify deploy --prod --dir=dist
```

### Netlify Deploy Verification

The app is deployable to Netlify because:

- `npm run build` completes successfully.
- The production output is static.
- Required SVG files live in `public/` and are copied to `dist/`.
- No backend services are required.
- `netlify.toml` declares the correct build command and publish directory.

Current verification performed:

```bash
npm run build
npm run lint
```

Both commands should pass before deployment.

## How SVG Exploration Works

The main SVG exploration logic is in `src/App.jsx`.

### Loading SVGs

The selected SVG filename is stored in state:

```js
const [currentSvg, setCurrentSvg] = useState('poslovne_funkcije_ALL.svg');
```

The SVG is loaded as text:

```js
fetch(`/${currentSvg}`)
```

The root width and height attributes are replaced with `100%` so the diagram fills the canvas:

```js
let processed = text.replace(/width="[^"]+"/, 'width="100%"');
processed = processed.replace(/height="[^"]+"/, 'height="100%"');
```

The processed SVG string is inserted into the DOM:

```jsx
dangerouslySetInnerHTML={{ __html: svgContent }}
```

### Click Handling

The SVG is not converted to React elements. Instead, the app uses event delegation on the container:

```js
container.addEventListener('click', handleClick);
```

On click, the handler finds the closest SVG group:

```js
const group = e.target.closest('g');
```

Then it extracts text from `tspan` elements:

```js
const tspanText = Array.from(group.querySelectorAll('tspan'))
  .map(t => t.textContent)
  .join(' ')
  .replace(/\s+/g, ' ')
  .trim();
```

This text is used to find the matching node in `src/data.json`.

### Zoom Levels

Zoom level is determined by the clicked node type:

- application/entity nodes: `8`
- module nodes: `2`
- IPS/default nodes: `1.5`

Application nodes are identified by SVG metadata:

```text
<title>entity</title>
```

That matters because many application nodes do not literally contain the word "aplikacija" in their visible text.

### Drag-Aware Reset

The app distinguishes between a real background click and a drag:

- pointer movement up to 5px is treated as a click
- pointer movement above 5px is treated as drag

This prevents the app from resetting zoom after the user pans the canvas.

## How Content Is Matched

When a user clicks a node, the app tries to find a related object in `src/data.json`.

Matching is flexible:

```js
if (
  n.name.toLowerCase().includes(name.toLowerCase()) ||
  name.toLowerCase().includes(n.name.toLowerCase())
)
```

If no match is found, the app still creates a fallback node:

```js
{ name: text }
```

That fallback node is then passed to `ModuleView`, which can use generated content from `contentGenerator.js`.

## Editing the Diagrams

The app depends on several SVG conventions:

- Clickable visual nodes should be inside `<g>` groups.
- Text should be represented with `<text>` and/or `<tspan>` elements.
- Small application/entity nodes should include:

```xml
<title>entity</title>
```

If this metadata is removed, application zoom may fall back to default or module behavior.

### Replacing SVG Files

To replace the diagrams:

1. Export the new SVG.
2. Put it in `public/`.
3. Keep the expected filenames or update `src/App.jsx`.
4. Confirm that the SVG still has groups and text spans.
5. Run:

```bash
npm run build
```

### Important SVG Warning

Do not edit the diagrams with a tool that flattens all groups or converts all text to paths unless you also rewrite the click logic. The current click behavior depends on SVG groups and text content.

## Editing the Learning Content

Primary content lives in:

```text
src/data.json
```

Generated fallback content lives in:

```text
src/contentGenerator.js
```

### `data.json` Structure

The root data object is hierarchical. Nodes may have:

- `name`
- `children`
- `htmlContent`

Example shape:

```json
{
  "name": "Example node",
  "children": [],
  "htmlContent": "<p>Rich HTML content.</p>"
}
```

### HTML Content

`htmlContent` is rendered as HTML in `ModuleView`. Keep it controlled and trusted. Avoid inserting untrusted user-generated HTML.

### Fallback Content

If a node does not have `htmlContent`, `generateContent(module.name)` supplies:

- description
- popular apps
- case study
- quiz

This makes the app resilient even when SVG nodes do not map perfectly to extracted data.

## Styling Notes

Styling uses Tailwind CSS 4 through:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
```

Most visual styling is in JSX class names. Global CSS in `src/index.css` handles:

- body background
- Safari backdrop blur support
- SVG container layout
- custom scrollbars
- transform wrapper sizing
- SVG pointer cursor rules
- font smoothing

## Accessibility and UX Notes

Current strengths:

- Buttons have `title` attributes for toolbar controls.
- The side panel has a visible close button.
- Drag behavior avoids accidental reset.
- Keyboard focus is handled by browser defaults for buttons.

Potential future improvements:

- Add explicit `aria-label` attributes to icon-only toolbar buttons.
- Add keyboard shortcuts for zoom/reset.
- Add escape-key handling to close the side panel.
- Add a visible selected-node state in the SVG.
- Improve color contrast in low-opacity helper text if needed.

## Security Notes

The app uses `dangerouslySetInnerHTML` in two places:

1. SVG injection in `src/App.jsx`
2. HTML content rendering in `src/components/ModuleView.jsx`

This is acceptable only because the SVG and `htmlContent` are local, project-controlled assets.

Do not load untrusted SVG or HTML from user input or external URLs without sanitization.

If external content is added later, use an HTML/SVG sanitizer and revisit the rendering strategy.

## Troubleshooting

### SVG does not appear

Check that the SVG exists in `public/`:

```text
public/poslovne_funkcije_ALL.svg
public/poslovne_funkcije.svg
```

Then confirm the app is requesting the expected path:

```js
fetch(`/${currentSvg}`)
```

### Clicking a node opens generic/fallback content

The SVG text may not match any `name` in `src/data.json`. Either:

- adjust the node name in `data.json`
- adjust SVG text
- improve the matching logic in `src/App.jsx`

### Application nodes do not zoom enough

Confirm the node group contains:

```xml
<title>entity</title>
```

Without this, the app may not classify the node as an application/entity.

### Background click resets while dragging

The current drag threshold is 5px. If accidental resets happen on sensitive trackpads, increase this value in `src/App.jsx`:

```js
didDragRef.current = Math.hypot(deltaX, deltaY) > 5;
```

### Netlify deploy cannot find SVG files

Make sure the SVG files are in `public/`, not only in `src/` or the project root. Vite copies `public/` assets into the deploy root.

### Netlify deploy serves blank page

Check:

- build command is `npm run build`
- publish directory is `dist`
- `netlify.toml` is committed
- local `npm run build` succeeds

### Build warns about chunk size

Vite currently warns that the JS chunk is larger than 500kB after minification. This is a warning, not a deploy blocker.

Possible future optimizations:

- dynamic import for the side panel
- remove unused library features
- split animation-heavy components
- reduce JSON/content payload if it grows

## Maintenance Checklist

Before committing or deploying:

```bash
npm run lint
npm run build
```

When changing SVG files:

- verify both overview and detailed modes
- click IPS nodes
- click module nodes
- click application/entity nodes
- drag the canvas and confirm it does not reset
- click empty canvas and confirm it resets/closes the panel
- confirm SVG files are still available from `/filename.svg`

When changing content:

- validate `src/data.json` syntax
- click representative nodes
- inspect rich HTML rendering
- complete at least one quiz

When changing dependencies:

- run `npm install`
- commit `package.json` and `package-lock.json`
- run build and lint

## Source Attribution

The app UI cites:

```text
Panian & Curko ed. 2010. Poslovni informacijski sustavi. Element, Zagreb
```

The visible app citation uses Croatian spelling with diacritics:

```text
Panian & Ćurko ed. 2010. Poslovni informacijski sustavi. Element, Zagreb
```

Keep this attribution visible if the diagrams and content remain based on that source.
