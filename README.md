# RythuMitra – Direct Farmer to Owner Marketplace

**Tagline:** *Direct Sell. Better Price. No Mediator!*

RythuMitra is a full-stack agricultural marketplace built with **React.js + Tailwind CSS** on the frontend and **Java Spring Boot + MySQL** on the backend. It connects farmers directly with shop owners, supermarkets, hotels, and wholesalers—eliminating middlemen and ensuring fair farm-gate prices.

## Project Structure

```
rythumitra/
├── backend/                # Java Spring Boot REST API (Maven Wrapper included)
│   ├── src/main/java/com/rythumitra/
│   │   ├── config/         # Security, CORS, Web uploads, GlobalExceptionHandler, DataSeeder
│   │   ├── controller/     # Auth, Crops, Farmer, Owner, Messages, Uploads, Public Stats & Contact
│   │   ├── dto/            # Validated Request/Response DTOs
│   │   ├── model/          # JPA Entities (User, Crop, PurchaseRequest, Message, ContactInquiry)
│   │   ├── repository/     # Spring Data JPA Repositories
│   │   ├── security/       # JWT token utility & filter + BCrypt password hashing
│   │   └── service/        # Business logic & stock deduction
│   └── src/main/resources/
│       ├── application.properties      # Primary MySQL configuration
│       └── application-dev.properties  # Embedded H2 profile for instant local testing
├── frontend/               # React + Vite + Tailwind CSS v4
│   ├── public/images/      # Agricultural illustrations & sample crop images
│   └── src/
│       ├── api/            # Axios REST API client with JWT interceptor
│       ├── components/     # Navbar, Footer, CropCard, CropDetailModal, ChatPanel, Illustrations
│       ├── context/        # AuthContext
│       └── pages/          # HomePage, MarketplacePage, AuthPage, FarmerDashboard, OwnerDashboard
└── database/
    └── schema.sql          # MySQL DDL script
```

## Database Setup (MySQL)

1. Ensure MySQL 8+ is running on `localhost:3306`.
2. Optionally execute `database/schema.sql`, or let Hibernate create tables automatically:
   ```sql
   CREATE DATABASE IF NOT EXISTS rythumitra;
   ```
3. Update `backend/src/main/resources/application.properties` with your MySQL `username` and `password` if different from `root`/`root`.

## Running the Application

### 1. Start the Backend (Spring Boot)
From `rythumitra/backend`:
- **With MySQL (Production Default):**
  ```powershell
  .\mvnw.cmd spring-boot:run
  ```
- **Without local MySQL installed (Embedded H2 Dev Profile):**
  ```powershell
  .\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=dev"
  ```
The API server starts on `http://localhost:8085` and automatically seeds sample farmers, owners, crops, purchase requests, and messages on first launch.

### 2. Start the Frontend (React + Vite)
From `rythumitra/frontend`:
```powershell
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api` and `/uploads` requests directly to the Spring Boot server on port `8085`.

## Demo Credentials
- **Farmer Account:** `farmer@rythumitra.com` / `farmer123`
- **Owner / Buyer Account:** `owner@rythumitra.com` / `owner123`
