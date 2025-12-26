# Lesson 6 — Routing (React + Vite)

A small demo React application scaffolded with Vite that demonstrates client-side routing.

## Features

-   Minimal Vite + React setup
-   Client-side routing with dedicated pages: Home, About, Posts, Single Post
-   404 handling with `PostNotFound` and `NotFound` pages

## Tech stack

-   Vite
-   React
-   (React Router or a similar routing approach used in `src/App.jsx`)

## Prerequisites

-   Node.js 16+ and npm (or yarn / pnpm)

## Getting started

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

## Project structure (important files)

-   `index.html` — app entry page
-   `src/main.jsx` — React entry, mounts the app
-   `src/App.jsx` — application root; defines routes and layout
-   `src/Navbar.jsx` + `Navbar.css` — top navigation
-   `src/pages/Home.jsx` — Home page
-   `src/pages/About.jsx` — About page
-   `src/pages/Posts.jsx` — Posts listing
-   `src/pages/SinglePost.jsx` — Dynamic post page (e.g., `/posts/:id`)
-   `src/pages/PostNotFound.jsx` — Shown when a requested post is missing
-   `src/pages/NotFound.jsx` — Generic 404 page

## Routing notes

-   The routes are declared in `src/App.jsx`. Look for the route that renders `SinglePost.jsx` — it typically uses a dynamic segment like `/posts/:id`.
-   `PostNotFound.jsx` is displayed for invalid post IDs; `NotFound.jsx` handles unmatched routes.
-   To add a new route: create a new page component under `src/pages`, then register a `<Route>` for it in `src/App.jsx`.

## Resources

-   React Router documentation: https://reactrouter.com

## Development tips

-   Keep page components small and focused — use `src/pages` to organize route targets.
-   Use the `Navbar` component for navigation links; update it when adding new top-level routes.

## License & notes

-   This repository is a teaching/demo project used for routing lessons.
-   Feel free to adapt, extend, and experiment.
