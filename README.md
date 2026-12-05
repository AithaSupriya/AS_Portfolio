# Aitha Supriya Portfolio

A React portfolio for Aitha Supriya, a full stack developer in Hyderabad. It includes hero artwork, project case studies, a contact form, and an admin workspace.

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

## Engineering decisions

- **React and Express.** React renders the public site and admin workspace. Express handles API requests, so database access and email credentials stay on the server.
- **Database schema.** The Supabase migration defines separate PostgreSQL tables for project listings, contact inquiries, reviews, and analytics. This keeps content, messages, and activity records independently manageable through the admin workspace.
- **Shared project data.** The public work list and project pages read from `src/data/profile.json`. Each case study can explain its engineering decisions and link to the public site from the same project entry.

To add a real headshot, put the approved image in `public/photo/` and set `portraitUrl` in `src/data/profile.json`. Project entries support a `gallery` array of public asset paths for screenshots.

## Deployment

The portfolio is live at [aitha-supriya-portfolio.vercel.app](https://aitha-supriya-portfolio.vercel.app).
The included `vercel.json` builds the React site and routes requests to the Express API.
Once the GitHub repository is linked to the Vercel project, pushing to `main` triggers a production deployment.

Run `npm run lint`, `npm test`, and `npm run build` before pushing. Configure contact email credentials in Vercel's production environment settings.

See the [installation guide](INSTALL.md) for Supabase, email, admin, and deployment setup. The original template attribution is recorded in the [license](LICENSE).
