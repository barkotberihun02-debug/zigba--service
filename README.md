# Service Marketplace

The application is split into independent frontend and backend projects. Work is
being delivered in the requested phases; this initial setup covers project
structure and frontend installation only.

## Structure

- `frontend/` - React and TypeScript application built with Vite.
- `backend/` - reserved for the Node.js API. Its source, migration, seed, and
  test directories will be initialized in the backend phases.

## Frontend commands

Run these commands from `frontend/`:

```powershell
npm install
npm run dev
npm run build
npm run lint
```

Backend setup and database configuration will be added in their respective
phases. Do not put credentials in source files; use environment variables when
those integrations are implemented.
