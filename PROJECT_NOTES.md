# Astrologer CRM - Project Notes

## Tech Stack

### Frontend
- **React 18.3** — UI library with hooks
- **Vite 6.0** — Build tool and dev server (fast HMR)
- **React Router 6.28** — Client-side routing
- **React Query 5.64** — Server state management, caching, and synchronization
- **Axios 1.7** — HTTP client with centralized configuration
- **Tailwind CSS 3.4** — Utility-first styling
- **PostCSS & Autoprefixer** — CSS processing

### Backend
- **Node.js + Express 4.21** — RESTful API server
- **Mongoose 8.9** — MongoDB ODM and schema validation
- **express-validator 7.2** — Input validation middleware
- **CORS 2.8** — Cross-origin request handling
- **Nodemon 3.1** — Development hot-reload
- **dotenv 16.4** — Environment variable management
- **MongoDB Memory Server** — In-memory MongoDB for testing/seeding

### Development & Deployment
- Scripts: npm (dev, build, seed, start)
- Environment: `.env` for `MONGO_URI` and client-side `VITE_API_BASE_URL`
- Node version: Modern ES6+ with ES modules

---

## Architecture

### Backend Structure
```
server/
├── app.js                 # Express app setup (routes, middleware)
├── server.js              # Server entry point
├── seed.js                # Database seeding script
├── controllers/           # Business logic handlers
├── routes/                # Thin route definitions
├── models/                # Mongoose schemas
├── validators/            # Input validation rules (express-validator)
├── middleware/            # Error handling, validation
└── utils/                 # Helpers (DB connection, zodiac calculation)
```

**Key Patterns:**
- Controllers handle all business logic; routes are thin delegates
- Centralized error handling middleware catches exceptions
- Input validation via `express-validator` before reaching controllers
- `catchAsync` wrapper for async error handling in controllers

### Frontend Structure
```
client/
├── src/
│   ├── api/               # Axios HTTP wrappers (clients.js, consultations.js)
│   ├── hooks/             # React Query hooks for data fetching & mutations
│   ├── pages/             # Page components (Dashboard, Clients, Detail, Forms)
│   ├── components/        # Reusable UI components
│   ├── utils/             # Helpers (date formatting, stats calculation)
│   └── App.jsx            # Router setup
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind theming
└── .env                   # API base URL
```

**Key Patterns:**
- React Query hooks abstract data fetching and caching
- Mutation hooks for POST/PUT/DELETE operations
- Component composition for reusability (StatCard, ClientCard, etc.)
- Centralized axios instance for DRY HTTP requests

### Data Models

**Client**
- `name`, `email` (unique), `phone`, `dob`, `notes`
- `zodiacSign` — auto-derived from DOB via pre-save hook
- `createdAt` — timestamp

**Consultation**
- `clientId` — reference to Client
- `date`, `type` (enum: natal/transit/synastry/solar return), `summary`
- `followUpDate` — optional future consultation date
- `createdAt` — timestamp

---

## Key Assumptions

1. **Zodiac Derivation** — Zodiac sign is automatically calculated and stored at client creation/update based on DOB. No manual entry required.

2. **MongoDB Requirement** — The app requires a running MongoDB instance. Connection string must be set via `MONGO_URI` env var. For local development, a `.env` file is expected.

3. **Follow-up Tracking** — Consultations have optional follow-up dates for CRM-style reminder functionality. The dashboard highlights upcoming and overdue follow-ups.

4. **API Base URL** — Client assumes server runs on `http://localhost:5000/api` by default. Override with `VITE_API_BASE_URL` env var.

5. **Single Astrologer** — The app is designed for a single astrologer managing their own clients and consultations. No multi-user or role-based access control.

6. **Consultation Types** — Predefined types (natal, transit, synastry, solar return) are fixed; no custom types.

7. **No Authentication** — The current design assumes no auth. For production, add JWT/session middleware.

---

## Key Features

- **Client Management** — Create, read, update clients with auto-derived zodiac signs
- **Consultation Tracking** — Record consultations with follow-up dates
- **Dashboard** — Overview of upcoming and overdue follow-ups
- **Consultation Timeline** — Visual timeline of all consultations for a client
- **Search & Filter** — Find clients and consultations
- **Responsive UI** — Tailwind CSS for mobile-friendly design
- **Cached State** — React Query caches data to reduce API calls

---

## Future Improvements

### High Priority
1. **Authentication & Authorization** — Add JWT or session-based auth to secure the API and enable multi-user support
2. **User Roles** — Support admin, astrologer, and client roles with permission-based UI rendering
3. **Data Export** — Export client and consultation records as CSV/PDF for records or analysis
4. **Validation Enhancements** — Add more robust validation (e.g., future date constraints, email format, phone format)

### Medium Priority
5. **Search Optimization** — Add full-text search or Elasticsearch for large client databases
6. **Pagination** — Implement cursor-based or offset pagination for large result sets
7. **Soft Delete** — Archive clients/consultations instead of hard delete for audit trail
8. **Audit Logging** — Track who changed what and when for compliance
9. **Email Notifications** — Send follow-up reminders via email or SMS
10. **Customizable Consultation Types** — Allow astrologers to define custom consultation types

### Nice-to-Have
11. **Calendar View** — Interactive calendar showing consultations and follow-ups
12. **Client Portal** — Allow clients to view their own consultation history and book follow-ups
13. **Analytics Dashboard** — Charts and insights on consultation patterns, zodiac distribution, etc.
14. **File Attachments** — Attach birth charts, notes, or other documents to consultations
15. **Dark Mode** — Theme toggle for UI preference
16. **Mobile App** — Native React Native or Flutter app for on-the-go access
17. **Backup & Restore** — Automated MongoDB backups and restore functionality
18. **Rate Limiting** — API rate limiting to prevent abuse

### Technical Debt
19. **Error Boundaries** — Add React error boundaries for better error UI
20. **Unit Tests** — Add Jest/Vitest tests for components, hooks, and API functions
21. **Integration Tests** — Test API endpoints with real MongoDB (or in-memory)
22. **E2E Tests** — Cypress or Playwright tests for user workflows
23. **API Documentation** — Swagger/OpenAPI docs for API endpoints
24. **Performance Monitoring** — Add APM tools to track slow queries and API response times
25. **Logging Strategy** — Centralized logging (e.g., Winston, structured JSON logs)
26. **Database Indexing** — Optimize frequently queried fields (email, zodiacSign, followUpDate)
27. **Connection Pooling** — Tuning MongoDB connection pool for production loads

---

## Development Workflow

### Setup
```bash
# Create .env in project root
MONGO_URI=mongodb://localhost:27017/astrologer-crm

# Server
cd server && npm install && npm run seed && npm run dev

# Client (in another terminal)
cd client && npm install && npm run dev
```

### Common Commands
- `npm run dev` — Start dev server with hot-reload (client & server)
- `npm run build` — Production build (client only)
- `npm run seed` — Populate MongoDB with sample data (server)
- `npm start` — Production start (server)

### Build & Deployment
- Client builds to `client/dist` via Vite
- Server can be deployed as Node.js app (e.g., Heroku, AWS Lambda, Docker)
- Environment variables must be set in the deployment platform

---

## Notes for Maintainers

- **Zodiac Calculation** — Located in `server/utils/zodiac.js`. Update if zodiac date ranges need correction.
- **Error Handling** — All async route handlers use `catchAsync` wrapper. Errors are centrally handled by `errorHandler` middleware.
- **Validators** — Validation schemas are in `server/validators/`. Add new rules here, not scattered in controllers.
- **React Query** — Hooks in `client/src/hooks/` manage all server state. Avoid useState for server data.
- **API Versioning** — All routes are under `/api` prefix. Consider versioning (e.g., `/api/v1`) if breaking changes occur.
- **Styling** — Tailwind CSS is configured globally. Use utility classes; avoid custom CSS where possible.

---

## Potential Issues & Mitigations

| Issue | Cause | Mitigation |
|-------|-------|-----------|
| 404 when seeding | MongoDB not running | Start MongoDB service: `sudo systemctl start mongod` |
| CORS errors | Frontend and backend on different origins | Ensure `VITE_API_BASE_URL` matches server URL; CORS middleware is enabled |
| Stale data | React Query cache not invalidating | Manually trigger refetch or set `staleTime` and `gcTime` in hooks |
| Zodiac wrong | DOB stored as string, not Date | Ensure `dob` is parsed as Date in validators before saving |
| React hydration mismatch | (Not applicable in SPA) | N/A for this client-side-only app |

---

## References

- [React Query Docs](https://tanstack.com/query/latest)
- [Express Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
