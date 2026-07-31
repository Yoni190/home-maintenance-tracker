# Home Maintenance Tracker

A full-stack web application that helps homeowners organize recurring maintenance tasks, receive reminders, and manage subscriptions.

## Features

- User authentication with JWT
- Category management
- Maintenance item management
- Track last completed and next due dates
- Complete maintenance tasks
- Premium subscription using Moyasar
- Responsive dashboard
- PostgreSQL database
- RESTful API

## Tech Stack

### Backend
- ASP.NET Core Web API
- Entity Framework Core
- PostgreSQL
- JWT Authentication
- Moyasar Payment Gateway

### Frontend
- React
- React Router
- Axios
- Tailwind CSS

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

## Installation

### Backend

```bash
git clone ...
cd HomeMaintenanceApi

dotnet restore
dotnet ef database update
dotnet watch
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend

```json
{
  "ConnectionStrings": {
    ...
  },
  "Jwt": {
    ...
  },
  "Moyasar": {
    ...
  }
}
```

### Frontend

```env
VITE_API_URL=
VITE_MOYASAR_PUBLIC_KEY=
```

## Project Structure

```
Controllers/
Services/
Models/
DTOs/
Data/
Migrations/
```

## Future Improvements

- Email reminders
- Push notifications
- File uploads
- Apple Pay support
- Multi-language support