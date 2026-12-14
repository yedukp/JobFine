# JobFine
 
A responsive job portal landing page built with **React** and **Vite**. It includes a controlled search, category browsing, URL-based filtering and client-side routing. This is a frontend-only project that uses sample data.
 
**Live demo:** (https://job-fine.vercel.app/)
 
 
---
 
## Features
 
- **Responsive layout** for mobile (375px), tablet and desktop, with a hamburger menu under 800px
- **Hero section** with floating cards, a layered image composition and a stats block
- **Controlled search form** whose query is stored in the URL (`/jobs?q=angular`), so results are shareable and survive a refresh
- **Category browsing**: clicking a category filters the job list
- **Job filtering** across title, company, location, job type and category, with an empty state
- **Client-side routing** with React Router, including a 404 page
- **Reusable components** with data kept separate from UI (`data.js`)
- **Brand logo bar** using SVG logos with a grayscale-to-color hover effect
 
## Tech stack
 
| Area | Tools |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite |
| Routing | React Router DOM |
| Styling | Plain CSS (custom properties, Flexbox, Grid, media queries) |
| Font | Lexend (Google Fonts) |
| Hosting | Vercel |
 
## Project structure
 
```
jobfine/
├── public/
│   ├── favicon.svg
│   └── logos/              # brand SVGs
├── src/
│   ├── assets/             # hero image
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── LogoBar.jsx
│   │   ├── Categories.jsx
│   │   ├── FeaturedJobs.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Jobs.jsx
│   ├── data.js             # nav links, brands, categories, jobs
│   ├── App.jsx             # routes
│   ├── main.jsx
│   └── index.css           # global styles and design tokens
├── vercel.json             # SPA rewrite rule
└── package.json
```
 
## Getting started
 
**Prerequisites:** Node.js 18 or later.
 
```bash
# clone the repository
git clone https://github.com/yedukp/jobfine.git
cd jobfine
 
# install dependencies
npm install
 
# start the dev server
npm run dev
```
 
The app runs at `http://localhost:5173`.
 
### Scripts
 
| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
 
## How it works
 
- **Search state lives in the URL.** The home page navigates to `/jobs?q=<term>`, and the Jobs page reads the term with `useSearchParams`. This makes results linkable and keeps the back button working.
- **Derived data.** The filtered job list is computed from the query on each render rather than stored in state.
- **Responsive design.** Layouts use CSS Grid and Flexbox, with `clamp()` for fluid typography and breakpoints at 900px, 800px, 600px and 520px.
- **Design tokens.** Colors are defined as CSS custom properties in `:root` and reused across components.
 
## Deployment
 
The project is deployed on Vercel. Because it is a single-page application, `vercel.json` rewrites every path to `index.html`, so refreshing on `/jobs` does not return a 404:
 
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
 
Pushing to `main` triggers an automatic production deployment.
 
## What I practiced
 
- Component-based architecture and props
- Controlled inputs and lifting state up
- Client-side routing, query parameters and a catch-all route
- Responsive layout without a CSS framework
- Deploying a Vite SPA to Vercel
 
## Roadmap
 
- [ ] Job detail page (`/jobs/:id`) using `useParams`
- [ ] Replace static data with a mock API, including loading and error states
- [ ] Accessibility pass (focus states, keyboard navigation for the mobile menu)
 
## Notes
 
- All job listings are sample data.
 
## Author
 
**Yedu Krishnan**
[GitHub](https://github.com/yedukp) · [LinkedIn](https://linkedin.com/in/yedukrishnankp42)