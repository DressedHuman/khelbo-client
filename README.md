# Khelbo (client)

Players in Bangladesh often book a turf by phone, and two teams can end up with the same hour. Khelbo shows the free hours, takes payment online and never sells one slot twice.

- Live site: https://khelbo-client.vercel.app
- Live server: https://khelbo-server.vercel.app
- Server repo: https://github.com/DressedHuman/khelbo-server

## Roles and test logins

The password is `Khelbo123` for all three.

| Role | Email | Can do |
| --- | --- | --- |
| Player | player@khelbo.com | Book and pay, cancel, review turfs they played on |
| Turf owner | owner@khelbo.com | Manage own turfs, approve, complete or cancel bookings |
| Admin | admin@khelbo.com | See all bookings and payments, change roles, block users |

## Features

- Search, filter, sort and pagination, all done on the server
- Hourly booking with SSLCommerz checkout (sandbox)
- A dashboard, menu and stats for each role
- Email and Google login, then back to the page you wanted
- Loading, empty and error states, and a mobile layout

## Tech stack

Next.js, Tailwind CSS, TanStack Query. The server uses Express, MongoDB and SSLCommerz.

## Where the token is stored

The JWT is in an `httpOnly` cookie, so JavaScript on the page cannot read it. This protects the token if a bad script ever runs on the site. With localStorage, that script could steal it.

`next.config.mjs` forwards `/api` to the server. The browser sees one website, so the cookie is first-party and works in every browser. `SameSite=Lax` stops other sites from sending requests with it.

## Folders

```
src/app         pages
src/components  shared UI
src/lib         API calls, login state, date and money format
```

## Run locally

Start the server first, then:

```
npm install
cp .env.example .env.local
npm run dev
```

| Variable | Use |
| --- | --- |
| `SERVER_URL` | Express server address. Rebuild after changing it. |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google login. The button is hidden when this is empty. |
