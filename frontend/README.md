# OBE Intelligence — Frontend Web Application

**Project:** AI-Driven Outcome-Based Education (OBE) System  
**University:** PMAS-Arid Agriculture University, Rawalpindi  
**Stack:** React.js (ES6+ JSX), Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Environment Variables & Backend Integration

Configured in `.env` (see `.env.example`):

- `VITE_API_BASE_URL=http://localhost:8080/api` — Spring Boot Core REST API
- `VITE_AI_API_BASE_URL=http://localhost:8000/api` — Python FastAPI / LangChain / NLP API
- `VITE_USE_MOCK_DATA=true` — Uses `src/mock/services/*` when `true`. Set to `false` to route all service calls through `coreApiClient` and `aiApiClient` in `src/services/api/httpClient.js` without modifying page components.
