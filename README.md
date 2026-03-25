<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
</p>

# 🏠 Real Estate Management System

A full-stack web application for managing real estate operations — properties, customers, agents, transactions, payments, and more. Built with **React**, **Express.js**, and **MySQL** as a DBMS course project.

---

## ✨ Features

| Module | Description |
|--------|-------------|
| **📊 Dashboard** | Analytics overview with stats cards, bar & pie charts (Recharts), and recent transactions |
| **🏗️ Properties** | Manage property listings with owner, type, agent assignment, location, price & status |
| **👥 Customers** | Full CRUD for customer records (name, phone, email, address) |
| **🤝 Agents** | Agent management with commission rate tracking |
| **🏢 Owners** | Property owner directory |
| **💰 Transactions** | Track sales & rental deals linking properties, customers, and agents |
| **💳 Payments** | Record payments against transactions with multiple payment modes |
| **📅 Visits** | Schedule and track property visits by customers |
| **🔐 Authentication** | JWT-based login with protected routes and bcrypt password hashing |

---

## 🛠️ Tech Stack

### Frontend
- **React 19** with React Router v7
- **Vite 8** — fast dev server & build tool
- **Tailwind CSS 4** — utility-first styling
- **Recharts** — interactive bar & pie charts
- **Lucide React** — modern icon set
- **React Hot Toast** — sleek toast notifications
- **Axios** — HTTP client

### Backend
- **Node.js** with **Express 4**
- **MySQL 2** — async/await connection pool
- **JWT (jsonwebtoken)** — token-based authentication
- **bcryptjs** — password hashing
- **dotenv** — environment configuration
- **CORS** — cross-origin support

---

## 📁 Project Structure

```
project/
├── client/                     # React Frontend
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Images & icons
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Layout.jsx      # App shell with sidebar
│   │   │   ├── Sidebar.jsx     # Navigation sidebar
│   │   │   ├── Modal.jsx       # Reusable modal dialog
│   │   │   ├── StatsCard.jsx   # Dashboard stat cards
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── pages/              # Route pages
│   │   │   ├── Dashboard.jsx   # Analytics & overview
│   │   │   ├── Properties.jsx
│   │   │   ├── Customers.jsx
│   │   │   ├── Agents.jsx
│   │   │   ├── Owners.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Payments.jsx
│   │   │   ├── Visits.jsx
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   └── api.js          # Axios instance with auth interceptor
│   │   ├── App.jsx             # Routing & protected routes
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   └── package.json
│
├── server/                     # Express Backend
│   ├── config/
│   │   └── db.js               # MySQL connection pool
│   ├── controllers/            # Route handlers
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── properties.js
│   │   ├── customers.js
│   │   ├── agents.js
│   │   ├── owners.js
│   │   ├── propertyTypes.js
│   │   ├── transactions.js
│   │   ├── payments.js
│   │   └── visits.js
│   ├── routes/                 # Express route definitions
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── properties.js
│   │   ├── customers.js
│   │   ├── agents.js
│   │   ├── owners.js
│   │   ├── propertyTypes.js
│   │   ├── transactions.js
│   │   ├── payments.js
│   │   └── visits.js
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware
│   ├── seed.sql                # Database schema + sample data
│   ├── index.js                # Server entry point
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Schema

The MySQL database (`REAL_ESTATE_DB`) contains 9 tables:

```
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│   CUSTOMER   │      │    AGENT     │      │PROPERTY_OWNER│
│──────────────│      │──────────────│      │──────────────│
│ customer_id  │      │ agent_id     │      │ owner_id     │
│ name         │      │ name         │      │ name         │
│ phone        │      │ phone        │      │ phone        │
│ email        │      │ email        │      │ email        │
│ address      │      │ commission_  │      └──────┬───────┘
└──────┬───────┘      │   rate       │             │
       │              └──────┬───────┘             │
       │                     │              ┌──────┴───────┐
       │              ┌──────┴───────┐      │   PROPERTY   │
       │              │              │      │──────────────│
       │              │              ├──────│ property_id  │
       │              │              │      │ owner_id (FK)│
       ├──────────────┤ TRANSACTION  │      │ type_id (FK) │
       │              │──────────────│      │ agent_id (FK)│
       │              │ transaction_ │      │ location     │
       │              │   id         │      │ price        │
       │              │ property_id  │      │ status       │
       │              │ customer_id  │      └──────┬───────┘
       │              │ agent_id     │             │
       │              │ date / type  │      ┌──────┴───────┐
       │              │ final_price  │      │PROPERTY_TYPE │
       │              └──────┬───────┘      │──────────────│
       │                     │              │ type_id      │
       │              ┌──────┴───────┐      │ type_name    │
       │              │   PAYMENT    │      └──────────────┘
       │              │──────────────│
       │              │ payment_id   │      ┌──────────────┐
       │              │ transaction_ │      │  ADMIN_USER  │
       │              │   id (FK)    │      │──────────────│
       │              │ amount       │      │ admin_id     │
       └──────────────│ payment_date │      │ username     │
                      │ payment_mode │      │ password     │
     ┌────────────┐   └──────────────┘      │ name         │
     │   VISIT    │                         └──────────────┘
     │────────────│
     │ visit_id   │
     │ property_id│
     │ customer_id│
     │ visit_date │
     └────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MySQL** (v8 recommended)
- **npm** or **yarn**

### 1. Clone the Repository

```bash
git clone https://github.com/naitikk31/Real_Estate_Management_System.git
cd Real_Estate_Management_System
```

### 2. Set Up the Database

Open MySQL and execute the seed file to create the schema and insert sample data:

```bash
mysql -u root -p < server/seed.sql
```

Or copy-paste the contents of `server/seed.sql` into your MySQL client (MySQL Workbench, phpMyAdmin, etc.).

### 3. Configure Environment Variables

Create a `.env` file in the `server/` directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=REAL_ESTATE_DB
DB_PORT=3306

JWT_SECRET=your_secret_key_here
PORT=5000
```

### 4. Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 5. Run the Application

Open **two terminals**:

```bash
# Terminal 1 — Start the backend
cd server
npm run dev
```

```bash
# Terminal 2 — Start the frontend
cd client
npm run dev
```

The app will be available at **http://localhost:5173** (frontend) and the API at **http://localhost:5000** (backend).

### 6. Login

Use the default admin credentials:

| Field    | Value      |
|----------|------------|
| Username | `admin`    |
| Password | `admin123` |

---

## 📡 API Endpoints

All protected routes require a JWT token in the `Authorization: Bearer <token>` header.

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/login` | Admin login | ❌ |
| `GET` | `/api/dashboard/stats` | Dashboard analytics | ✅ |
| `GET/POST/PUT/DELETE` | `/api/customers` | Customer CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/agents` | Agent CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/owners` | Owner CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/properties` | Property CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/property-types` | Property Type CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/transactions` | Transaction CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/payments` | Payment CRUD | ✅ |
| `GET/POST/PUT/DELETE` | `/api/visits` | Visit CRUD | ✅ |
| `GET` | `/api/health` | Health check | ❌ |

---

## 📸 Screenshots

> _Coming soon — run the app locally to see the UI!_

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is developed as part of a **DBMS course (Semester 4)** academic project.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/naitikk31">Naitik</a>
</p>
