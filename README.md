# Trivexa Labs

**AI • AUTOMATION • SOFTWARE ENGINEERING**

A modern, production-ready website for Trivexa Labs — a software engineering and AI automation agency.

## Overview

Trivexa Labs is a three-person technology team focused on building practical software solutions, AI systems, automation workflows, backend systems, APIs and software testing solutions.

## Features

- **Modern React Frontend** — Built with React 18, Vite, Tailwind CSS and React Router
- **Responsive Design** — Optimized for mobile, tablet and desktop
- **Dark Theme** — Premium dark technology/SaaS aesthetic
- **Multiple Pages** — Home, About, Services, Projects, Team, Contact, 404
- **Project Filtering** — Dynamic category filtering on projects page
- **Project Details** — Detailed project pages with architecture diagrams
- **Contact Form** — Ready for Django REST API or n8n webhook integration
- **SEO Ready** — Meta tags, Open Graph, robots.txt, sitemap.xml
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation
- **Backend Architecture** — Django REST Framework contact API prepared

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Lucide React

### Backend (Optional)
- Django
- Django REST Framework
- PostgreSQL (production) / SQLite (development)
- Python 3.11+

## Folder Structure

```
trivexa-labs/
├── frontend/          # React + Vite frontend
│   ├── public/        # Static assets
│   ├── src/           # Source code
│   │   ├── components/# Reusable components
│   │   ├── pages/     # Page components
│   │   ├── data/      # Data files
│   │   └── services/  # API services
│   ├── package.json
│   └── vite.config.js
├── backend/           # Django backend (optional)
│   ├── config/        # Django settings
│   ├── contact/       # Contact API app
│   └── requirements.txt
├── README.md
└── .gitignore
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`.

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The backend will run on `http://localhost:8000`.

## Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

## Production Build

```bash
cd frontend
npm run build
```

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Backend (Render/Railway)

1. Push backend code to GitHub
2. Connect to Render or Railway
3. Set environment variables
4. Deploy

## Connecting Frontend to Backend

1. Update `VITE_BACKEND_API_URL` in your `.env` file
2. Update `src/services/contactService.js` to use the real API endpoint
3. Uncomment the actual API call and remove the simulation

## n8n Integration

1. Update `VITE_N8N_WEBHOOK_URL` in your `.env` file
2. Update `src/services/contactService.js` to use the n8n webhook
3. Configure your n8n workflow to receive the contact form data

## License

© 2026 Trivexa Labs. All rights reserved.
