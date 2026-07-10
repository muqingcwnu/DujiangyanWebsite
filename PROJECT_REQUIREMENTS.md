# Dujiangyan Heritage Platform — Project Requirements

## 1. Project Overview

**Project name:** Dujiangyan Water Heritage & Administration Platform  
**Type:** JAVAEE full-stack web application (training / demonstration project)  
**Theme:** UNESCO World Heritage site — Dujiangyan Irrigation System (都江堰)

The platform combines a **public bilingual heritage website** (English / 中文) with a **Spring Boot administration backend** for content management, user authentication, and CRUD operations. Visitors explore hydraulics, history, and architecture; administrators manage site content through a secure panel.

---

## 2. Course Requirements Mapping

| Requirement | Implementation |
|-------------|----------------|
| Spring Framework / Spring MVC / Spring Boot | `heritage-api` — Spring Boot 3, Spring MVC REST controllers, Spring Data JPA |
| Login | JWT-based login (`POST /api/auth/login`), role-based access (ADMIN / USER) |
| Information display | Public heritage pages + REST read APIs (`GET /api/heritage`, gallery, timeline) |
| CRUD operations | Admin APIs for heritage sections, gallery items, timeline events, visitor feedback |
| Runnable & demonstrable | H2 in-memory DB with seed data; one-command startup for API + SPA |

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    heritage-spa (React + Vite)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Public site  │  │ Admin login  │  │ Admin dashboard  │  │
│  │ /en  /cn     │  │ /admin/login │  │ /admin/content   │  │
│  └──────┬───────┘  └──────┬───────┘  └────────┬─────────┘  │
└─────────┼─────────────────┼───────────────────┼────────────┘
          │                 │                   │
          └─────────────────┴───────────────────┘
                            │ HTTP / REST (JSON)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              heritage-api (Spring Boot 3)                   │
│  Spring Security │ Spring MVC │ Spring Data JPA │ Validation│
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  H2 / MySQL DB  │
                    └─────────────────┘
```

**Technology stack**

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion |
| Backend | Spring Boot 3.2, Spring MVC, Spring Security, Spring Data JPA |
| Database | H2 (demo) — switchable to MySQL for production |
| Auth | JWT (stateless) + BCrypt password hashing |
| Build | Maven (backend), npm (frontend) |

---

## 4. Functional Requirements

### 4.1 User Authentication (Login)

| ID | Requirement | Priority |
|----|-------------|----------|
| AUTH-01 | Users can log in with username and password | Must |
| AUTH-02 | Passwords stored with BCrypt hashing | Must |
| AUTH-03 | Successful login returns JWT token | Must |
| AUTH-04 | Two roles: `ADMIN` (full CRUD), `USER` (read + submit feedback) | Must |
| AUTH-05 | Invalid credentials return 401 with clear message | Must |
| AUTH-06 | Token required for protected admin endpoints | Must |
| AUTH-07 | Demo accounts pre-seeded for presentation | Should |

**Demo accounts**

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| visitor | visitor123 | USER |

### 4.2 Information Display (Public)

| ID | Requirement | Priority |
|----|-------------|----------|
| DISP-01 | Bilingual public site at `/en` and `/cn` | Must |
| DISP-02 | Sections: hero, intro, features, timeline, gallery, UNESCO, water tech, map | Must |
| DISP-03 | Public REST APIs return heritage content as JSON | Must |
| DISP-04 | Content can be loaded from backend (dynamic) with static fallback | Should |
| DISP-05 | Interactive Panda Guide (AI chat) on public site | Nice |
| DISP-06 | Responsive layout for mobile and desktop | Must |

### 4.3 CRUD Operations (Admin)

| ID | Requirement | Priority |
|----|-------------|----------|
| CRUD-01 | **Heritage sections** — Create, Read, Update, Delete | Must |
| CRUD-02 | **Gallery items** — Create, Read, Update, Delete | Must |
| CRUD-03 | **Timeline milestones** — Create, Read, Update, Delete | Must |
| CRUD-04 | **Visitor feedback** — Users submit; Admin list/delete | Should |
| CRUD-05 | All write operations require ADMIN role | Must |
| CRUD-06 | Input validation on all create/update requests | Must |
| CRUD-07 | Admin dashboard UI for managing records | Must |

### 4.4 Enhanced Features (Idea Enhancement)

| ID | Feature | Description |
|----|---------|-------------|
| ENH-01 | **Content CMS** | Admin edits bilingual titles/bodies without touching code |
| ENH-02 | **Hydraulic schematic** | Interactive SVG diagram of Fish Mouth, Flying Sand Weir, Bottle-Neck Channel |
| ENH-03 | **Timeline explorer** | Scrollable history from 256 BC to UNESCO inscription (2000) |
| ENH-04 | **AI heritage guide** | Panda mascot answers visitor questions (DeepSeek API) |
| ENH-05 | **Feedback loop** | Logged-in users rate sections; admin reviews in dashboard |
| ENH-06 | **Audit fields** | `createdAt`, `updatedAt` on all managed entities |
| ENH-07 | **API health check** | `GET /api/health` for deployment verification |

---

## 5. Data Model

### User
- `id`, `username`, `passwordHash`, `role` (ADMIN | USER), `createdAt`

### HeritageSection
- `id`, `sectionKey`, `titleEn`, `titleCn`, `bodyEn`, `bodyCn`, `imageUrl`, `sortOrder`, `published`, `createdAt`, `updatedAt`

### GalleryItem
- `id`, `category` (bridge | water | architecture | unesco), `src`, `altEn`, `altCn`, `captionEn`, `captionCn`, `sortOrder`, `createdAt`, `updatedAt`

### TimelineEvent
- `id`, `year`, `titleEn`, `titleCn`, `bodyEn`, `bodyCn`, `sortOrder`, `createdAt`, `updatedAt`

### Feedback
- `id`, `userId`, `sectionKey`, `rating` (1–5), `message`, `createdAt`

---

## 6. REST API Specification

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/auth/me` | User | Current user profile |

### Heritage Sections
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/heritage` | Public | List published sections |
| GET | `/api/heritage/{id}` | Public | Get one section |
| POST | `/api/heritage` | Admin | Create section |
| PUT | `/api/heritage/{id}` | Admin | Update section |
| DELETE | `/api/heritage/{id}` | Admin | Delete section |

### Gallery
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/gallery` | Public | List gallery items |
| POST | `/api/gallery` | Admin | Create item |
| PUT | `/api/gallery/{id}` | Admin | Update item |
| DELETE | `/api/gallery/{id}` | Admin | Delete item |

### Timeline
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/timeline` | Public | List events |
| POST | `/api/timeline` | Admin | Create event |
| PUT | `/api/timeline/{id}` | Admin | Update event |
| DELETE | `/api/timeline/{id}` | Admin | Delete event |

### Feedback
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/feedback` | Admin | List all feedback |
| POST | `/api/feedback` | User | Submit feedback |
| DELETE | `/api/feedback/{id}` | Admin | Delete feedback |

### System
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | Public | Health check |

---

## 7. Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-01 | Backend starts on port **8080**; frontend on **5173** |
| NFR-02 | CORS enabled for local development |
| NFR-03 | API responses use consistent JSON envelope where applicable |
| NFR-04 | H2 console available at `/h2-console` for demo (dev profile only) |
| NFR-05 | Seed data loads automatically on first startup |
| NFR-06 | No secrets committed to version control |

---

## 8. Demonstration Script

1. **Start backend:** `cd heritage-api && mvn spring-boot:run`
2. **Start frontend:** `cd heritage-spa && npm install && npm run dev`
3. **Public site:** Open `http://localhost:5173/en` — browse heritage content
4. **Login:** Go to `/admin/login` — sign in as `admin` / `admin123`
5. **CRUD demo:** Admin dashboard — create/edit/delete a heritage section or gallery item
6. **API demo:** Use browser or Postman — `GET http://localhost:8080/api/heritage`
7. **Database:** Open H2 console to show persisted data

---

## 9. Project Structure

```
DujiangyanWebsite-main/
├── PROJECT_REQUIREMENTS.md    ← this document
├── heritage-api/              ← Spring Boot backend
│   ├── pom.xml
│   └── src/main/java/com/dujiangyan/heritage/
│       ├── HeritageApiApplication.java
│       ├── config/            Security, CORS, DataSeeder
│       ├── controller/        REST controllers
│       ├── dto/               Request/response objects
│       ├── entity/            JPA entities
│       ├── repository/        Spring Data repositories
│       ├── service/           Business logic
│       └── security/          JWT filter & utilities
├── heritage-spa/              ← React frontend
│   ├── src/pages/             HeritagePage, AdminLogin, AdminDashboard
│   └── server/index.mjs       Dev server + chat proxy
└── images/                    ← Source image assets
```

---

## 10. Future Enhancements (Optional)

- MySQL persistence for production deployment
- File upload for gallery images (Spring Multipart)
- OAuth2 / SSO integration
- Redis session cache
- Spring Boot Actuator metrics
- Docker Compose for one-click deployment
- Thymeleaf admin pages as alternative to React admin UI

---

## 11. Acceptance Criteria

The project is **complete** when:

- [ ] Spring Boot application runs without errors
- [ ] Login works with JWT and role-based authorization
- [ ] At least three entity types support full CRUD via REST API
- [ ] Public site displays heritage information (static or API-driven)
- [ ] Admin UI allows create, edit, and delete operations
- [ ] Demonstration can be performed live in under 10 minutes
- [ ] README documents setup and demo steps
