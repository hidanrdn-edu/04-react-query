# React Movies

A movie search app built with React and TypeScript. Search for any film by keyword and browse results fetched in real time from the [TMDB](https://www.themoviedb.org/) API.

## Features

- Search movies by keyword with instant results from TMDB
- Responsive movie grid with poster images and titles
- Modal with full movie details — backdrop image, overview, release date, and rating
- Modal closes on button click, backdrop click, or `Esc` key
- Toast notifications for empty search input and no-results responses
- Loading indicator and error message for async states

## Tech stack

- React 19 + TypeScript
- Vite
- Axios
- React Query
- React Hot Toast
- CSS Modules + modern-normalize

## Getting started

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root and add your TMDB access token:

```
VITE_TMDB_TOKEN=your_token_here
```

> Get your token at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)

3. Start the dev server:

```bash
npm run dev
```
