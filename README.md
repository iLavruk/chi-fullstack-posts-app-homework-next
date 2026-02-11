# CHI Posts App (Next.js)

Next.js App Router application for browsing museum posts, with SSR public feed and client-side auth areas.

## Features

- Server-side rendered public feed with pagination (`?page=`)
- Auth (login/register) with client-side guards
- Create and delete your posts
- Comments on posts
- Realtime notifications via WebSocket

## Tech Stack

- Next.js 14 + React 18
- Redux Toolkit
- Ant Design
- Axios
- Socket.io-client

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run start`

## Configuration

- API base URL is defined in `src/constants/apiUrl.ts`
