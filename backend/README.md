# Trivexa Labs Backend

Django REST Framework backend for Trivexa Labs contact form API.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Copy environment variables:
```bash
cp ../.env.example .env
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Start server:
```bash
python manage.py runserver
```

## API Endpoints

- `POST /api/contact/` - Submit contact form

## Deployment

### Render
1. Create new Web Service
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Railway
1. Create new project
2. Connect GitHub repository
3. Set environment variables
4. Deploy
