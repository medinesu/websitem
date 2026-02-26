# Portfolio — Full-Stack Personal Website

A production-ready portfolio website for a Computer Engineer, built with **React** (frontend) and **Spring Boot** (backend), backed by **PostgreSQL**.

---

## 🏗 Project Structure

```
websitem/
├── frontend/           # React + Vite
│   ├── src/
│   │   ├── components/ # All UI components
│   │   ├── i18n/       # EN/TR translations
│   │   ├── utils/      # API client
│   │   ├── App.jsx     # Root component
│   │   ├── main.jsx    # Entry point
│   │   └── index.css   # Design system
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/            # Spring Boot (Java 17)
│   ├── src/main/java/com/portfolio/
│   │   ├── controller/ # REST API endpoints
│   │   ├── service/    # Business logic
│   │   ├── repository/ # JPA repositories
│   │   ├── model/      # Entity classes
│   │   ├── dto/        # Data Transfer Objects
│   │   ├── config/     # CORS configuration
│   │   └── exception/  # Global error handler
│   ├── src/main/resources/application.properties
│   └── pom.xml
└── database/
    └── schema.sql      # PostgreSQL schema + sample data
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** >= 18
- **Java** >= 17
- **PostgreSQL** >= 14
- **Maven** >= 3.8

### 1. Database Setup
```bash
# Create database
psql -U postgres -c "CREATE DATABASE portfolio_db;"

# Run schema
psql -U postgres -d portfolio_db -f database/schema.sql
```

### 2. Backend
```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Description                |
|--------|---------------------------|----------------------------|
| POST   | `/api/messages`           | Send a message             |
| GET    | `/api/messages`           | Get all messages           |
| GET    | `/api/messages/unread`    | Get unread messages        |
| PATCH  | `/api/messages/:id/read`  | Mark message as read       |
| POST   | `/api/contact`            | Submit contact form        |
| GET    | `/api/about?lang=en`      | Get about info by language |
| POST   | `/api/about`              | Save about data            |
| POST   | `/api/feedback`           | Submit feedback            |
| GET    | `/api/feedback`           | Get all feedback           |
| GET    | `/api/feedback/unreviewed`| Get unreviewed feedback    |
| PATCH  | `/api/feedback/:id/review`| Mark feedback as reviewed  |

---

## 🎨 Design Features
- Dark professional theme with glassmorphism
- Framer Motion scroll-reveal animations
- Particle background (tsparticles)
- Gradient text effects
- Animated skill bars
- Timeline-based experience section
- Responsive mobile-first design

## 🌐 Multilingual
- English (EN) and Turkish (TR) toggle
- All UI text fully translated via react-i18next

## ⚙️ Tech Stack
| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Framer Motion, i18next |
| Backend   | Java 17, Spring Boot 3.2, JPA      |
| Database  | PostgreSQL                          |
| Styling   | CSS3, Glassmorphism, CSS Grid/Flex  |
