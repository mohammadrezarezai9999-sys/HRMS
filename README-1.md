# HRMS — Human Resource Management System

Full-stack HR platform with **Admin** and **Employee** portals: attendance, leave, payroll, contracts, documents, performance reviews, bilingual UI (Dari / English), light & dark themes, and optional WebAuthn fingerprint check-in.

---

## Live architecture

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, React Router, Axios |
| Backend | Django, Django REST Framework, SimpleJWT |
| Database | PostgreSQL (local or Neon) |
| Auth | JWT (+ optional token blacklist) |
| Biometrics | WebAuthn (platform / FIDO2) |
| i18n | Dari (دری) + English, RTL-aware |
| Theme | Light (default) + icy-charcoal dark mode |
| Deploy | Frontend → Vercel · Backend → Render · DB → Neon |

---

## Features

### Admin
- Dashboard KPIs
- Users & employees (profiles, departments, positions)
- Attendance overview
- Leave types & request approval
- Payroll (base, overtime, bonus, deduction, **tax**, net)
- Contracts, documents, performance, notifications
- Optional fingerprint enrollment when creating an employee

### Employee
- Personal dashboard
- Check-in / check-out (click or WebAuthn)
- Leave requests
- View payroll, contracts, performance, documents, notifications

### Cross-cutting
- Role-based access (`ADMIN` / `EMPLOYEE`)
- Bilingual UI + Shamsi/Gregorian display helpers for payroll
- Responsive layout with collapsible sidebar (HR toggle)
- Light / dark theme (persisted in `localStorage`)

---

## Project structure

```text
HRMS/
├── backend/
│   ├── config/           # settings (base, development, production)
│   ├── hrms/             # domain app (models, API, WebAuthn, seed)
│   ├── manage.py
│   ├── requirements.txt
│   └── Procfile
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/   # layouts, theme & language switchers
│   │   ├── context/      # Auth, Language, Theme
│   │   ├── i18n/
│   │   ├── pages/
│   │   └── utils/        # dates (Jalali), webauthn
│   └── vercel.json
└── README.md
```

---

## Quick start (local)

### Backend

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # if present — set SECRET_KEY and DB settings
python manage.py migrate
python manage.py seed_data    # optional demo data
python manage.py createsuperuser
python manage.py runserver
```

API: `http://127.0.0.1:8000/api/`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: `http://localhost:5173`

Optional `frontend/.env`:

```env
VITE_API_URL=http://127.0.0.1:8000/api/
```

---

## Environment (production checklist)

**Never commit real secrets.** Use host dashboards (Render / Vercel / Neon).

Backend examples:

```env
DJANGO_SETTINGS_MODULE=config.settings.production
DEBUG=False
SECRET_KEY=<long-random>
ALLOWED_HOSTS=your-api.onrender.com
DATABASE_URL=postgresql://.../hrms_db?sslmode=require
CORS_ALLOWED_ORIGINS=https://your-app.vercel.app
CSRF_TRUSTED_ORIGINS=https://your-app.vercel.app
WEBAUTHN_RP_ID=your-app.vercel.app
WEBAUTHN_ORIGINS=https://your-app.vercel.app
```

Frontend:

```env
VITE_API_URL=https://your-api.onrender.com/api/
```

---

## Security notes for GitHub

- `.env` files must stay **out of Git** (listed in `.gitignore`).
- Seed passwords (e.g. `12345678`) are for **local/demo only** — change them on any public deployment.
- Putting **source code** on a public repo does **not** by itself give strangers admin access to your live site or database.
- Risk starts if you publish: production `SECRET_KEY`, DB passwords, API tokens, or weak live accounts.

See also `SECURITY_AUDIT.md` if present in the repo.

---

## Theme (light / dark)

- Toggle: moon/sun control next to the language switcher.
- Preference stored as `hrms_theme` in `localStorage`.
- Dark palette: charcoal / ash with a cool icy undertone (not purple).

---

## License

MIT (or your preferred license)

## Author

**Mohammad Reza Rezai**  
GitHub / LinkedIn — update with your public profiles.
