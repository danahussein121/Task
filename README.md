# AUTH PROJECT

## Project Overview

This project is a full-stack user authentication system using:

* Backend: Node.js, Express, MSSQL
* Frontend: React (Vite)
* Database: Microsoft SQL Server
* Encryption: Custom XOR-based encryption with salt and pepper
* Styling: Tailwind/Bootstrap (optional)

The system includes secure user signup and signin, email validation, strong passwords, and a custom encryption mechanism.

## Prerequisites

* Node.js v20+
* npm or yarn
* Microsoft SQL Server
* VS Code or preferred IDE
* Postman (for API testing)

## Database Setup

1. Open SQL Server Management Studio (SSMS).
2. Create a database, e.g., `auth_db`.
3. Create a table `UsersManagement`:

```sql
CREATE TABLE UsersManagement (
  id INT PRIMARY KEY IDENTITY(1,1),
  fullName NVARCHAR(100),
  firstName NVARCHAR(50),
  lastName NVARCHAR(50),
  email NVARCHAR(100) UNIQUE,
  username NVARCHAR(50),
  mobile NVARCHAR(20),
  password_hash NVARCHAR(255),
  salt NVARCHAR(50),
  created_at DATETIME DEFAULT GETDATE()
);
```

4. Make sure SQL Server allows TCP/IP connections (SQL Server Configuration Manager → SQL Server Network Configuration → TCP/IP → Enable).
5. Note your server name, database name, username, and password for `.env`.

## Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Create a `.env` file:

```env
DB_USER=your_sql_user
DB_PASSWORD=your_password
DB_SERVER=localhost
DB_NAME=auth_db
DB_PORT=1433
```

3. Install dependencies:

```bash
npm install express mssql cors dotenv
```

4. Ensure `db.js` and `encryptions.js` are configured properly.
5. Start the backend server:

```bash
node server.js
```

The backend will run on `http://localhost:5000`.

## Frontend Setup

1. Navigate to your frontend folder:

```bash
cd frontend
```

2. Initialize a React app (if not already done):

```bash
npm create vite@latest .
npm install
npm install axios zxcvbn
npm install --save-dev tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Configure Tailwind in `tailwind.config.js` and include it in `index.css`.
4. Run the frontend:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.

## Running Both Frontend & Backend

* Backend: `node server.js` → `http://localhost:5000`
* Frontend: `npm run dev` → `http://localhost:5173`
* CORS is already configured in backend to allow requests from frontend.

## API Endpoints

### Signup

POST `/signup`

Body:

```json
{
  "fullName": "Dana Hussein",
  "firstName": "Dana",
  "lastName": "Hussein",
  "email": "dana@example.com",
  "password": "StrongPass123!",
  "mobile": "0591234567"
}
```

Response:

```json
{
  "message": "User registered successfully",
  "username": "dana.hussein"
}
```

### Signin

POST `/signin`

Body:

```json
{
  "email": "dana@example.com",
  "password": "StrongPass123!"
}
```

Response:

```json
{
  "message": "Login successful",
  "user": { "id": 1, "username": "dana.hussein" }
}
```
