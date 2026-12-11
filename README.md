# Hotel Management

A planned Next.js application for a single hotel. Guests will be able to browse
rooms on server-rendered pages, make reservations, and chat with an assistant.
Hotel staff will manage rooms and reservations through a private administration
area. A public booking API is also planned.

## Run the workspace

Use Node.js 24 and pnpm 10.33.0. From a clean checkout:

    pnpm install --frozen-lockfile
    pnpm dev

Open http://localhost:3000 for Spanish or /en for English. Both pages are
rendered on request. No credentials or external services are needed.
This first slice is a workspace landing page, not a working staff directory.

    pnpm test
    pnpm typecheck
    pnpm build
    pnpm start

Next.js provides routing, SSR and the production server. React defines the
views; React DOM renders them. TypeScript and the Node, React and React DOM
type definitions are development-only. Tests use Node's built-in runner.
Oxlint, Storybook and mock API tooling belong to their own backlog items.
