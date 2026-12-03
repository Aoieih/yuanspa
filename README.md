Yuan Spa — Website Redesign

An academic frontend redesign of Yuan Spa, built as a multi-page Single Page Application (SPA) with React, React Router, Bootstrap classes, and the Bootswatch Sandstone theme.

Academic project. All team members, testimonials, and the reservation form are fictional sample content. The reservation form is a frontend demo only: nothing is sent to a server or to the real spa.

Reference(Orighinal) website: https://yuanspa..net/

1. Business Background

Yuan Spa (also written Yu-An Spa) is a Philippine massage and wellness spa with two known branches:

- Balanga: Capitol Drive, City of Balanga, Bataan (Central Luzon)
- Tomas Morato: 168 Tomas Morato Avenue, Diliman, Quezon City (Metro Manila)

Its menu centers on massage and body treatments, with sessions of about 1 to 2 hours, plus shorter add-on services. Public listings show different types of treatment. Both branches are rated highly by customers on public booking and review platforms. The brand describes itself as a calm retreat where serenity meets luxury, with skilled therapists and a quiet atmosphere.

2. Why it needs improvement


The redesign keeps the spa's calm identity and improves how information is organized and how guests reserve.

| # | Problem in the current site | How this redesign addresses it |
| 1 | Information about the spa, services, and branches is not clearly separated into pages. | Separate routes for Home, Treatments, About, and Reserve, so visitors find things faster. |
| 2 | Guests cannot easily see who is behind the care (no clear team section). | An About page with a "Meet our team" section. |
| 3 | Booking depends on an external third-party platform, which takes the guest away from the spa's own site. | An in-site Reserve page with a full form (personal info, treatment, branch, date, time, guests, requests). The treatment is pre-filled when the guest clicks "Book Now" on a card. |
| 4 | Treatments are hard to browse and compare. | Category filters (All, Massage, Healing, Wellness) on the Treatments page. |
| 5 | Little social proof on the main site. | A testimonials section on the Home page. |
| 6 | The spa's purpose and values are not stated. | An "Our purpose and values" section on the About page. 
| 7 | Navigation is limited. | A persistent responsive navbar with a clear "Book a Session" call to action, plus a footer with site links. |

3. Features

- mobile responsive layout (Bootstrap grid and custom CSS breakpoints)
- Single Page Application: navigation never reloads the page (React Router)
- Informative landing page: philosophy, statistics, featured treatments, experience, benefits, testimonials, booking call to action
- Reusable components
- Dummy data kept in one file with consistent namingconventions
- Controlled form with required-field validation
- Scroll-to-top on every route change
- 404 page for unknown routes

4. Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | `HomePage` | Hero, philosophy, stats, featured treatments, experience, benefits, testimonials, booking call to action |
| `/treatments` | `TreatmentsPage` | Full treatment collection with category filter buttons and price note |
| `/about` | `AboutPage` | Brand story, mission, vision, values, and the sample team |
| `/reserve` | `ReservePage` | Demo reservation form and a confirmation summary after submitting |
| `*` | 404 | Friendly "page not found" message with a link home |

5. Tech Stack

- React (latest) with Vite, JavaScript only (no TypeScript)
- React Router DOM
- Bootstrap (classes only) and Bootswatch (Sandstone theme)
- Plain CSS with CSS variables for the design tokens

No component libraries are used. Every component (Navbar, Hero, cards, etc.) is custom-built, and only Bootstrap classes weere used for layout and utilities.

6. Project Structure

```
src/
├── assets/
│   └── images/             
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Footer.jsx
│   ├── SectionHeading.jsx
│   ├── TreatmentCard.jsx
│   ├── TestimonialCard.jsx
│   └── TeamCard.jsx
├── data/
│   └── spaData.js          
├── pages/
│   ├── HomePage.jsx
│   ├── TreatmentsPage.jsx
│   ├── AboutPage.jsx
│   └── ReservePage.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 7. Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer (includes npm)
- [Git](https://git-scm.com/)

Check your versions:

```bash
node -v
npm -v
```

Windows and Mac steps

The commands are the same on both. Use **Command Prompt, PowerShell, or Git Bash** on Windows, and **Terminal** on Mac.

1. Clone the repository

   ```bash
   git clone <YOUR-REPOSITORY-URL>
   ```

2. Go into the project folder

   ```bash
   cd <YOUR-PROJECT-FOLDER-NAME>
   ```

3. Install the dependencies

   ```bash
   npm install
   ```

4. Start the development server

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

Other scripts

```bash
npm run build     # create a production build
npm run preview   # preview the production build locally
```

Troubleshooting

- `npm install` fails: delete `node_modules` and `package-lock.json`, then run `npm install` again.
- Port already in use: Vite will pick the next free port. Use the URL it prints.
- Mac permission errors:** do not use `sudo`. Reinstall Node via the official installer or `nvm`.

8. Data

All dummy data lives in `src/data/spaData.js`:

- `treatments`: id, name, category, description, duration, price, image, featured
- `teamMembers`: id, name, role, description, image
- `testimonials`: id, name, location, message
- `locations`: list of branch names used by the reservation form

9. Credits and Disclaimer

- Images that was used are sourced from Pinterest(https://www.pinterest.com/) and belong to their original owners. They are used here for academic, non-commercial purposes only.
- Fonts: Cormorant Garamond and DM Sans (Google Fonts).
- This is a student project for learning purposes. It is not affiliated with Yuan Spa. Names, reviews, and prices on the site are samples.




# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
