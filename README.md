# 🌍 Around The World

A React app for exploring countries around the world — search by name, filter by region, and view detailed information about each country including population, capital, currencies, and languages.

## Features

- 🔍 **Search** for any country by name
- 🌐 **Filter** countries by region (Africa, Asia, Europe, Oceania, Americas)
- 📄 **Detailed view** for each country: population, capital, sub-region, top-level domain, currencies, and languages
- 🌗 **Dark / Light mode** toggle
- ⚡ Fast local caching using `localStorage` to avoid unnecessary API calls
- 📱 Fully responsive layout

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-select](https://react-select.com/)
- [countries.dev](https://countries.dev/) — free, keyless country data API

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
```

### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── component/       # Reusable UI components (Header, CountryCard, CountryList, SearchInput, RegionMenu, etc.)
├── pages/           # Route-level pages (Home, Country, Layout, Nopage)
├── useFetchData.js  # Custom hook for fetching and caching country data
└── App.jsx          # App routes
```

## API

This project fetches data from the [countries.dev](https://countries.dev/) API, a free and keyless alternative to the now-deprecated REST Countries v3.1 API. No API key or account is required.

## License

This project is open source and available for anyone to use or modify.
