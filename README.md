# Information Systems Playground

Information Systems Playground is an interactive learning application for exploring a map of business information systems, modules, and applications. Based on a classic textbook for the course, this interactive React application allows exploring through a radial D3 tree. Users can pan, zoom, click nodes, and open a contextual learning panel with descriptions, examples, case-study content, and quiz questions.

## Features

- Full-screen radial tree of business information systems, modules, and applications
- Pan, wheel zoom, toolbar zoom, and reset controls
- Click-to-focus zoom that increases by node depth
- Drag-aware background reset behavior
- Shared side panel for node details
- Generated fallback learning content and quizzes
- Nord-inspired radial node colors

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- D3 hierarchy and shape helpers
- React Zoom Pan Pinch
- Framer Motion
- Lucide React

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
│   └── favicon.svg
└── src
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data.json
    ├── contentGenerator.js
    └── components
        ├── ModuleView.jsx
        ├── Quiz.jsx
        └── RadialTree.jsx
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

## Data

The radial tree uses `src/data.json`. Each node can include:

- `name`
- `tier`
- `children`
- `htmlContent`

`RadialTree.jsx` uses the `tier` values to place nodes on visual rings and size/color them consistently.

## Source Attribution

Source material: Panian & Curko ed. 2010. Poslovni informacijski sustavi. Element, Zagreb.
