# Home Maintenance Tracker

A full-stack web application that helps homeowners organize recurring maintenance tasks, organize them into categories, track recurring schedules, and upgrade to a premium plan for unlimited usage.

## Live Demo

**Frontend:** https://home-maintenance-tracker-ui.vercel.app

## Features

- JWT Authentication (Register/Login)
- Category management
- Maintenance item management
- Recurring maintenance scheduling
- Track last completed and next due dates
- Mark maintenance tasks as completed
- Dashboard with maintenance overview
- Premium subscription using Moyasar
- Free users limited to 3 categories and 3 maintenance items
- Responsive user interface
- PostgreSQL database
- RESTful API

---

## Tech Stack

### Backend

- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- PostgreSQL
- JWT Authentication
- Moyasar Payment Gateway
- Docker

### Frontend

- React
- React Router
- Axios
- Tailwind CSS

### Deployment

- **Frontend:** Vercel
- **Backend:** Render (Docker)
- **Database:** Neon PostgreSQL

---

## Screenshots

### Login

![Login Screen](assets/login.png)

---

### Dashboard

![Dashboard](assets/home.png)

---

### Maintenance Items

![Maintenance Items](assets/maintenance_items.png)

---

### Premium Subscription

![Subscription](assets/subscription.png)

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd home-maintenance-tracker
```

### Backend

```bash
cd HomeMaintenanceApi

dotnet restore
dotnet ef database update
dotnet run
```

### Frontend

```bash
cd frontend

npm install
npm run dev
```

---

## Environment Variables

### Backend (`appsettings.json`)

```json
{
  "ConnectionStrings": {
    "NamedConnection": "<POSTGRES_CONNECTION_STRING>"
  },
  "Jwt": {
    "Key": "<JWT_SECRET>",
    "Issuer": "<JWT_ISSUER>",
    "Audience": "<JWT_AUDIENCE>",
    "ExpirationInMinutes": 60
  },
  "Moyasar": {
    "SecretKey": "<MOYASAR_SECRET_KEY>",
    "PublishableKey": "<MOYASAR_PUBLISHABLE_KEY>"
  }
}
```

### Frontend (`.env`)

```env
VITE_API_URL=<BACKEND_URL>
VITE_MOYASAR_PUBLIC_KEY=<MOYASAR_PUBLISHABLE_KEY>
```

---

## Deployment

The application is deployed using free hosting services:

| Service | Provider |
|---------|----------|
| Frontend | Vercel |
| Backend | Render (Docker) |
| Database | Neon PostgreSQL |

The backend is containerized using **Docker**, allowing consistent deployment across environments.

---

## Project Structure

```
HomeMaintenanceApi/
├── Controllers/
├── Services/
├── Models/
├── DTOs/
├── Data/
├── Migrations/
└── Configuration/

```

---

## Future Improvements

- Email reminders
- Apple Pay support
- File uploads
- Multi-language support

