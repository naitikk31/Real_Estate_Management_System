# Real Estate Management System

A comprehensive full-stack Real Estate Management System allowing distinct functionalities for users, agents, owners, and administrators. 

## Features
- **Role-Based Portals:** Separate tailored web interfaces and capabilities for Admins, Customers, Agents, and Owners.
- **Property Listings & Management:** View, add, update, and remove property listings.
- **Detailed Property Views:** Modal-based rich details for properties, including image galleries and comprehensive descriptions.
- **Secure Authentication:** JWT-based authentication for secure session management.

## Tech Stack
- **Frontend:** React.js, Vite, TailwindCSS, React Router DOM, Recharts, Lucide React
- **Backend:** Node.js, Express, MySQL, bcryptjs, jsonwebtoken

## Project Structure
- `client/`: React frontend application.
- `server/`: Node/Express backend API.

## Getting Started

### Prerequisites
- Node.js
- MySQL

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/naitikk31/Real_Estate_Management_System.git
   cd Real_Estate_Management_System
   ```

2. **Backend Setup:**
   ```bash
   cd server
   npm install
   # Configure your .env file with MySQL credentials
   npm run start
   ```

3. **Frontend Setup:**
   ```bash
   cd client
   npm install
   # Configure your .env file
   npm run dev
   ```

## License
MIT
