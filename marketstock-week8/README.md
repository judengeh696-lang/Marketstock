# MarketStock - week 8

Node 22.5 or later is needed (the project uses node:sqlite).

    npm install
    copy .env.example .env      (Windows)   |   cp .env.example .env
    npm run seed
    npm run dev

Open http://localhost:3000. The requests used for Weeks 7 and 8 are in `requests/`.
The Week 8 debugging notes are in `BUGS.md`.

Demo accounts (created by the seed script): owner 670000000 / demo-owner,
seller 670000001 / demo-seller.

Note: src/middleware/auth.js, schema.sql and scripts/seed.js are our own versions,
because the lecturer's starter files were not available to us.
