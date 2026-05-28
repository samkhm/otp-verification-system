# OTP Verification App (FastAPI + React)

A full-stack OTP verification project with:

- **Backend:** FastAPI + SQLAlchemy + PostgreSQL
- **Frontend:** React + TypeScript + Vite
- **OTP Delivery:** Twilio WhatsApp API

Users register, receive a 4-digit OTP, and verify their account before proceeding to login.

---

## Features

- User registration with first name, last name, phone, email, and password
- 4-digit OTP generation on signup
- WhatsApp OTP delivery using Twilio sandbox number
- OTP verification endpoint
- Frontend flow: Register -> Verify OTP -> Login page

---

## Project Structure

```text
otp-verification/
├── server/
│   ├── main.py
│   ├── config/
│   │   └── cfg.py
│   ├── controllers/
│   │   └── user_controller.py
│   ├── routes/
│   │   └── user_routes.py
│   ├── services/
│   │   ├── otp_service.py
│   │   ├── phone_utils.py
│   │   └── whatsapp_service.py
│   ├── models/
│   │   └── UserModel.py
│   └── database_models/
│       └── UserSchema.py
└── frontend/
    ├── src/
    │   ├── App.tsx
    │   └── authentication/
    │       ├── login/Login.tsx
    │       ├── reg/Register.tsx
    │       ├── very/Verify.tsx
    │       └── services/
    │           ├── main.api.ts
    │           ├── user.api.ts
    │           └── otp.api.ts
    └── package.json

Prerequisites
Python 3.10+
Node.js 18+
PostgreSQL
Twilio account (WhatsApp enabled / sandbox)


Backend Setup (FastAPI)
From project root:
cd server
python -m venv myenv
# Windows
myenv\Scripts\activate
# macOS/Linux
source myenv/bin/activate

Install dependencies:
pip install fastapi uvicorn sqlalchemy psycopg2-binary python-dotenv twilio pydantic[email]

Environment Variables
Create server/.env:
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token

Database Configuration
Database URL is currently hardcoded in server/config/cfg.py:
db_url = "postgresql://postgres:1234@localhost:5432/otp_database"

Update this value to match your local PostgreSQL credentials/database.

Run Backend
cd server
uvicorn main:app --reload
Backend runs on: http://127.0.0.1:8000

Frontend Setup (React + Vite)
From project root:
cd frontend
pnpm install
pnpm dev

If you don’t use pnpm:
npm install
npm run dev
Frontend runs on: http://localhost:5173

API Endpoints
Base path: /api/auth

Register User
POST /api/auth/reg-user

Request body:
{
  "fname": "John",
  "lname": "Doe",
  "phone": "07XXXXXXXX",
  "email": "john@example.com",
  "password": "secret123"
}

Response (example):
{
  "message": "User created successfully. OTP sent via WhatsApp.",
  "user_id": "uuid",
  "twilio_sid": "SMxxxxxxxx",
  "verified": false
}

Verify OTP
POST /api/auth/verify/{user_id}
Request body:
{
  "num1": "1",
  "num2": "2",
  "num3": "3",
  "num4": "4"
}

Response (example):
{
  "message": "OTP verified successfully",
  "user_id": "uuid",
  "verified": true
}

Frontend Routes
/register - registration form
/verify - OTP entry/verification
/login - login form UI (currently basic)

Current Notes / Limitations
Passwords are currently stored as plain text (not production-safe).
OTP is stored directly in DB.
No OTP expiry/retry limits yet.
DB URL should be moved to environment variables for better security.
Login backend flow is not implemented yet.

Recommended Next Improvements
Hash passwords with passlib/bcrypt
Add JWT auth for login sessions
Add OTP expiry and resend limits
Move DB connection string into .env
Add request validation and centralized error handling
Add tests (backend + frontend)

License
This project is for learning/demo purposes.

If you want, I can also generate a shorter “portfolio-style” README version (with screenshots section + quick demo steps).