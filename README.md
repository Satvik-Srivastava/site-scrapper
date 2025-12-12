# Site Scrapper

![Home page](assets/go-lang.png)

This repository contains a small full-stack site-scraper project composed of a Go backend and a React frontend:
- Backend: `backend/Pagio` — a simple scraper API using `goquery`.
- Frontend: `frontend` — React + Vite UI with a `ScrapeForm` that posts target URLs to the backend and displays returned content.

![Home page](frontend/public/home-page.png)
## What changed

- The frontend now uses the `ScrapeForm` component and sends POST requests to the backend `POST /scrape` endpoint with JSON `{ "url": "https://..." }`.
- The backend includes CORS headers so the frontend (running on a Vite dev port) can call the API on `localhost:8080`.
## Prerequisites

- Go 1.20+ (or compatible)
- Node.js 18+ and npm
## Run the backend

Open a terminal and run:
```powershell
cd backend/Pagio
go mod tidy
go run main.go
```

The backend listens on `:8080` and exposes `POST /scrape`.
## Run the frontend

Open a different terminal and run:
```powershell
cd frontend
npm install
npm run dev
```

Vite typically serves the app at `http://localhost:5173`.
## Usage

1. Start both backend and frontend as described above.
2. Open the frontend in your browser, paste a full website URL (include `https://`) into the form, and click `Scrape`.
3. The frontend will send a JSON POST to `http://localhost:8080/scrape` and display the returned `content` field in the UI.
If an error occurs, the UI will show the error message returned by the backend.

## Troubleshooting
- If the frontend shows CORS errors, confirm the backend is running and reachable at `http://localhost:8080`.
- If port `:8080` is already in use, change the port in `backend/Pagio/main.go` or stop the conflicting process.
- Use browser DevTools (Network/Console) to inspect the request and response payloads.

## Project layout
- `backend/Pagio` — Go scraper API
- `frontend` — React + Vite UI (components in `frontend/src/components`)

## Packages Used


- `github.com/PuerkitoBio/goquery` v1.11.0 — HTML scraping and DOM querying.
- `github.com/andybalholm/cascadia` v1.3.3 — CSS selector library (indirect dependency).
- `golang.org/x/net` v0.47.0 — additional network utilities (indirect dependency).

You can install the dependencies using `go mod tidy` (Go will fetch listed modules).

## Usage

Run the project with:

```
go run main.go
```

## Channels / Concurrency

This section explains how channels are used in the project. The diagram below shows the channels flow where relevant.

![Channels Working](assets/channels-working.png)

## Like the project?

If you liked this repo, please give it a star ⭐ on GitHub!

## Connect with me

Connect with me on X (Twitter): https://x.com/unknownrtiist

---