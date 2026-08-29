# The Sehat Buddy

This project is the frontend foundation for **The Sehat Buddy**, a healthcare web application.

## Tech Stack
* React 19
* Vite
* JavaScript
* Tailwind CSS v4
* React Router DOM
* Lucide React

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Run the development server:
```bash
npm run dev
```

## Build

Build the project for production:
```bash
npm run build
```

## Environment Setup
Create a `.env` file based on `.env.example`:
```env
VITE_API_BASE_URL=
VITE_APP_NAME=
```

## Architecture
The project follows a feature-oriented architecture:
* `src/features/` - Contains business logic separated by domains (e.g., doctors, appointments).
* `src/components/` - Reusable UI elements, layout components, and shared components.
* `src/app/` - Core application setup (Routing).
* `src/pages/` - Route-level page components.

## Current Project Status
The frontend UI is implemented with static mock data. It is ready for API integration.
