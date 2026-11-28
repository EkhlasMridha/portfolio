# Shimul Mridha — Portfolio

Personal portfolio website for Shimul Mridha, a software engineer. It is a single-page site with an animated landing section, an about section, selected work and a contact form.

## Features

- Animated landing page with an interactive dot-field background and an analog clock
- Smooth-scroll navigation between About, Works and Contact sections
- Scroll-triggered animations (About and Contact sections)
- Contact form that posts messages to a backend API, with toast notifications
- Responsive layout for desktop, tablet and mobile
- Respects `prefers-reduced-motion`

## Tech Stack

| Area      | Technology                          |
| --------- | ----------------------------------- |
| Framework | React 19, React Router 7            |
| Language  | TypeScript                          |
| Styling   | Sass (SCSS)                         |
| Tooling   | Create React App (`react-scripts`)  |
| Testing   | Jest, React Testing Library         |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

```bash
git clone https://github.com/EkhlasMridha/portfolio.git
cd portfolio
npm install
```

### Run locally

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000). The page reloads when you edit files.

## Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm start`     | Start the development server                     |
| `npm run build` | Create an optimized production build in `build/` |
| `npm test`      | Run the test suite in watch mode                 |

## Configuration

The contact form reads its API base URL from `public/api.config.js`:

```js
var baseURL = "https://api.shimoolz.com/v1/";
```

To develop against a local backend, switch to the commented `localhost` URL in that file. No build step is needed, because the file is served as-is.

## Project Structure

```
src/
├── Layout/       # App shell: navigation, footer, scroll-to-top
├── pages/        # Landing, About, Works, Contacts
├── shared/       # Reusable components (DotField, AnalogClock, toast, form hook, ...)
├── styles/       # Global styles and color variables
├── svgs/         # SVG assets
└── icons/        # Icon components
public/           # Static assets, manifest, runtime API config
docs/             # Additional documentation (deployment)
```

## Deployment

See [`docs/deployment.md`](docs/deployment.md) for deployment details.

## Contact

Use the contact form on the live site, or open an issue in this repository.
