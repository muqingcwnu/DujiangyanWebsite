# Dujiangyan Heritage Platform

Full-stack JAVAEE training project: bilingual heritage website + Spring Boot CMS backend.

## Quick Start

### 1. Backend (Spring Boot)

```bash
cd heritage-api
mvn spring-boot:run
```

API runs at **http://localhost:8080**

- Health: `GET /api/health`
- H2 console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:heritage`, user: `sa`, no password)

### 2. Frontend (React)

```bash
cd heritage-spa
npm install
npm run dev
```

Site runs at **http://localhost:5173**

## Demo Accounts

| Username | Password   | Role  |
|----------|------------|-------|
| admin    | admin123   | ADMIN |
| visitor  | visitor123 | USER  |

## Demonstration Flow

1. Open `http://localhost:5173/en` — browse the public heritage site
2. Scroll to **"From Spring Boot Backend"** — live CMS content from the API
3. Click **Admin** in the navbar → login as `admin` / `admin123`
4. Admin dashboard — create, edit, or delete heritage sections, gallery items, or timeline events
5. Refresh the public site to see updated API content
6. Test REST API directly: `GET http://localhost:8080/api/heritage`

## Project Structure

- `heritage-api/` — Spring Boot 3 (Security, MVC, JPA, JWT)
- `heritage-spa/` — React + Vite frontend
- `images/` — source image assets
- `PROJECT_REQUIREMENTS.md` — full requirements specification

## Tech Stack

**Backend:** Spring Boot, Spring MVC, Spring Security, Spring Data JPA, H2, JWT  
**Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion
