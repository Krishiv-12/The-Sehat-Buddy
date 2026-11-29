# The Sehat Buddy

A full-stack healthcare discovery and appointment management platform built with **React**, **Vite**, **Tailwind CSS**, **Node.js**, **Express**, and **MongoDB**.

Patients can search verified doctors, explore multispeciality hospitals, book diagnostic lab tests and surgery consultations, read health articles, and track their appointment requests. Administrators can manage doctors, hospitals, and incoming appointment requests from a dedicated Super Admin portal.

---

## Tech Stack

### Frontend (`client/`)
- **React 19** + **Vite 8**
- **Tailwind CSS v4**
- **React Router v7** (with lazy-loaded routes & protected/admin route guards)
- **Axios** (centralized API client with interceptors & token handling)
- **Lucide React** (icons)

### Backend (`server/`)
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose 9**
- **Authentication:** JWT + Bcrypt + 6-digit OTP verification (with built-in Demo OTP fallback when no SMS/Email gateway is configured)
- **Validation & Security:** Zod request validation, Helmet, CORS, Express Rate Limit, Morgan

---

## Key Features

- **Doctors Directory & Details (`/doctors`, `/doctors/:id`)**
  - Search and filter by speciality, city, consultation type (`ONLINE`, `IN_PERSON`, `BOTH`), and fee.
  - View doctor qualifications, experience, weekly availability schedule, practice locations, and request appointments.
- **Hospitals Directory & Details (`/hospitals`, `/hospitals/:id`)**
  - Browse clinics, multispeciality, and superspeciality hospitals with `24x7` and `Emergency Care` badges.
  - View hospital facilities, specialities, address with Google Maps link, and associated doctors.
- **Diagnostic Lab Tests (`/lab-tests`, `/lab-tests/:id`)**
  - Filter by category, view discounted pricing, sample type, report turnaround time, parameters covered, and preparation instructions.
- **Surgeries & Procedures (`/surgeries`, `/surgeries/:id`)**
  - Explore surgical procedures with estimated INR cost ranges, medical indications, procedure overview, recovery info, and consultation booking.
- **Health Content (`/health-content`, `/health-content/:slug`)**
  - Read published medical guides and preventive care articles.
- **Care Services (`/care-services`)**
  - Interactive *Coming Soon* showcase with planned home-care offerings and an early-access notification form.
- **User Account & Request Tracking (`/profile`, `/my-requests`)**
  - View and edit personal profile details (Name, Mobile, Gender, Date of Birth).
  - Track appointment requests by status (`ALL`, `PENDING`, `CONFIRMED`, `CANCELLED`), view coordinator notes, or cancel pending requests.
- **Super Admin Portal (`/admin`)**
  - Role-protected dashboard to create/list Doctors and Hospitals (with searchable speciality multi-select) and manage user appointment requests.

---

## Project Structure

```text
sehat-buddy/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── app/            # App entry & React Router config
│   │   ├── components/     # Auth guards, BookingModal, Navbar, Footer, UI helpers
│   │   ├── config/         # Environment config
│   │   ├── context/        # AuthContext
│   │   ├── features/       # Home page sections
│   │   ├── hooks/          # Custom hooks (useDebounce, useSEO)
│   │   ├── layouts/        # MainLayout & AdminLayout
│   │   ├── lib/            # Axios instance
│   │   ├── pages/          # Public, Details, Auth, User, and Admin pages
│   │   └── services/       # API service modules
│   ├── vercel.json         # SPA rewrite rules for Vercel
│   └── .env.example
├── server/                 # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/         # MongoDB connection
│   │   ├── controllers/    # Route handlers (Public, User, Auth, Admin)
│   │   ├── middleware/     # Auth, Admin, RateLimiter, Zod validation, ErrorHandler
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Versioned API routes (/api/v1/...)
│   │   ├── services/       # OTP & JWT token services
│   │   ├── utils/          # ApiError, ApiResponse, slugify, seedAll.js
│   │   ├── validators/     # Zod schemas
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
└── README.md
```

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js** v18+
- **MongoDB** (Local MongoDB or MongoDB Atlas connection URI)

### 1. Clone the Repository
```bash
git clone https://github.com/Krishiv-12/The-Sehat-Buddy.git
cd The-Sehat-Buddy
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `server/.env` from `server/.env.example`:
```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/sehat-buddy
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
OTP_EXPIRES_IN=5
DEMO_OTP_MODE=true
SUPER_ADMIN_EMAIL=admin@sehatbuddy.com
SUPER_ADMIN_MOBILE=9999999999
SUPER_ADMIN_PASSWORD=your_super_admin_password_here
```

Seed initial data (Super Admin, 20 Specialities, Hospitals, Doctors, Lab Tests, Surgeries, and Health Articles):
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd client
npm install
```

Create `client/.env` from `client/.env.example`:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_APP_NAME="The Sehat Buddy"
```

Start the frontend dev server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deployment

### Backend (`server/`) — Render / Railway
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** Set all variables from `server/.env.example` using your MongoDB Atlas URI and a strong `JWT_SECRET`. Keep `DEMO_OTP_MODE=true` if no SMS/Email gateway is connected so users can verify OTPs via the UI demo banner.

### Frontend (`client/`) — Vercel / Netlify
- **Root Directory:** `client`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_BASE_URL=https://<your-backend-url>/api/v1`
  - `VITE_APP_NAME=The Sehat Buddy`
- `client/vercel.json` is already included to handle React Router SPA rewrites.

---

## License

ISC
