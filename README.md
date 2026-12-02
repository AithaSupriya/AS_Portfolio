# Aitha Supriya Portfolio

A React portfolio for Aitha Supriya, a full stack developer in Hyderabad. It includes a scroll-driven portrait sequence, project case studies, a contact form, and an admin workspace.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. It starts at port 5173 and uses the next available port when needed. The command also starts the local Node API.

## Project layout

- `frontend/src/` contains React components, features, hooks, services, types, and utilities.
- `server/` contains the Express server and API handlers.
- `src/data/profile.json` contains the portfolio profile and project entries.
- `public/` contains the résumé and site assets.

## Deployment

The portfolio is live at [aitha-supriya-portfolio.vercel.app](https://aitha-supriya-portfolio.vercel.app).
The included `vercel.json` builds the React site and routes requests to the Express API.
Once the GitHub repository is linked to the Vercel project, pushing to `main` triggers a production deployment.

Run `npm run lint`, `npm test`, and `npm run build` before pushing. Configure contact email credentials in Vercel's production environment settings.

See the [installation guide](INSTALL.md) for Supabase, email, admin, and deployment setup. The original template attribution is recorded in the [license](LICENSE).
