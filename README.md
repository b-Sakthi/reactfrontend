# Tandora — Dance School & Performing Arts Studio

Frontend web application for **Tandora Dance School & Performing Arts Studio** (*"Where Passion Moves, Magic Happens"*), built with React, Material UI, and React Router.

- **Live Site:** [https://tandoraa.netlify.app/](https://tandoraa.netlify.app/)
- **Repository:** [https://github.com/b-Sakthi/reactfrontend](https://github.com/b-Sakthi/reactfrontend)

## Tech Stack

- **React** (`^19.3.1`) with Create React App (`react-scripts`)
- **React Router DOM** (`^7.18.8`) for client-side routing
- **Material UI** (`@mui/material` `^9.6.0`, `@mui/icons-material`) with custom theme (`src/theme.js`)
- **Bootstrap** & **React-Bootstrap**
- **Custom CSS** (`src/Assets/Css/`) using a Champagne Gold (`#b18a43`), Espresso (`#302a28`), Ivory (`#fff6ef`), and Sand (`#f7ece2`) palette

## Pages & Routes

| Route | Page |
| --- | --- |
| `/`, `/home` | Home |
| `/about` | About |
| `/classes` | Types of Classes (Ballet, Hip-Hop, Contemporary, Salsa, Jazz, Bharatanatyam) & Weekly Timetable |
| `/appointment` | Class & Trial Appointment Booking |
| `/gallery` | Studio Gallery |
| `/contact` | Contact |
| `/faq` | Frequently Asked Questions |
| `/policies`, `/privacy`, `/terms` | Studio Policies & Terms |
| `/login`, `/signup`, `/forgot-password` | Member Authentication |

## Project Structure

```text
tandora/
├── public/
│   ├── _redirects          # Netlify SPA fallback (/* /index.html 200)
│   ├── favicon.ico / .svg  # Tandora crest favicon
│   ├── index.html
│   └── manifest.json
└── src/
    ├── Assets/
    │   ├── Css/            # Theme tokens, global, navbar, auth, and page styles
    │   └── Images/         # Tandora logo & illustrations
    ├── components/         # Navbar, Footer, PageLoader, ScrollToTop
    ├── pages/              # Route page components
    ├── Routers/
    │   └── Approutes.jsx   # Application route definitions
    ├── App.js
    └── theme.js            # MUI theme & button overrides
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Deployment (Netlify)

This app is a client-side Single Page Application (SPA) with no backend. `public/_redirects` routes all paths to `/index.html` with status `200` so direct links and page refreshes work on Netlify.
