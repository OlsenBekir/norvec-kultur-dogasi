# Norvec Kultur Dogasi

A tour booking web app for trips in Norway, available in Turkish, English and Norwegian.

## Features

- Tour list and day-by-day tour details
- Reservation request form with server-side validation and rate limiting
- Admin page (password protected): list, confirm, cancel and delete reservations
- Short privacy notice on the reservation form

## Tech stack

| Part | Technology |
|---|---|
| Frontend | Next.js 16, React 19, Tailwind CSS 4 |
| Backend | Node.js 22, Express 5, Mongoose |
| Database | MongoDB |
| Runtime | Docker Compose |

## Getting started

You need Docker Desktop (or Docker Engine with Compose).

```bash
git clone https://github.com/OlsenBekir/norvec-kultur-dogasi.git
cd norvec-kultur-dogasi

# Create the secrets file (run once, never commit it)
printf 'MONGO_PASSWORD=%s\nADMIN_TOKEN=%s\n' "$(openssl rand -hex 24)" "$(openssl rand -hex 24)" > .env

docker compose up -d --build

# Load the sample tours (this replaces all existing tours)
docker compose exec backend node seed.js
```

| Page | Address |
|---|---|
| Site | http://localhost:3000/tr (also `/en`, `/no`) |
| Admin | http://localhost:3000/tr/admin |
| API | http://localhost:5001/api/tours |

The admin page asks for the value of `ADMIN_TOKEN` in `.env`.

## Daily use

```bash
docker compose up -d            # start
docker compose down             # stop (data is kept)
docker compose logs -f backend  # follow logs
docker compose up -d --build    # after backend or dependency changes
```

Changes in `frontend/src` show up without a rebuild.

`docker compose down -v` deletes the database.

MongoDB reads `MONGO_PASSWORD` only when the database is first created. To change it later, change it inside MongoDB as well.

## Status

This is a development setup, not ready for production. Still to do:

- Production build of the frontend
- Hosting, domain and HTTPS
- User accounts for admin access
- Automated database backups
- Company name and contact email in the privacy notice
- Deleting reservations 12 months after the tour date (currently manual)

## Project structure

| Folder | Content |
|---|---|
| `backend/routes` | HTTP endpoints |
| `backend/services` | Assistant rules and the Ollama call |
| `backend/middleware` | Auth, rate limit, validation, error handling |
| `backend/models` | MongoDB models |
| `backend/test` | Unit and API tests |
| `frontend/src/app` | Pages |
| `frontend/src/components` | UI components (`chat/` holds the assistant window) |
| `frontend/src/lib` | API address, shared types, helpers |

## Checks before committing

```bash
docker compose exec backend npm test
docker compose exec frontend npx tsc --noEmit
docker compose exec frontend npm run lint
```

## AI assistant

The assistant uses [Ollama](https://ollama.com) running on the host machine: `ollama pull qwen3.5:4b`.
