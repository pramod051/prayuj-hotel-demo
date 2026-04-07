# Prayuj Hotel — Booking Application

A full-stack luxury hotel booking application built with Next.js 14, Express.js, and MongoDB.

---

## Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | Next.js 14 (App Router), Tailwind CSS, Framer Motion |
| Backend   | Node.js, Express.js                             |
| Database  | MongoDB (Mongoose)                              |
| Auth      | JWT + OTP email verification                    |
| Payments  | Razorpay                                        |
| Email     | Nodemailer                                      |
| WhatsApp  | Twilio                                          |
| Realtime  | Socket.io                                       |
| Jobs      | node-cron                                       |
| Deploy    | Docker + Docker Compose                         |

---

## Project Structure

```
new-prayuj-hotel/
├── backend/          # Express API
├── frontend/         # Next.js App
├── docker-compose.yml
└── README.md
```

---

## Local Development (Without Docker)

### 1. Backend

```bash
cd backend
npm install
```

Edit `.env` with your credentials (see Environment Variables section below).

```bash
npm run dev
# API runs at http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:3000
```

---

## Docker Deployment

### Prerequisites
- Docker Desktop installed and running
- Docker Compose v2+

### Step 1 — Configure Environment Variables

Edit `backend/.env` before building:

```env
PORT=5000
MONGO_URI=mongodb://admin:prayuj_secret@mongodb:27017/prayuj_hotel?authSource=admin
JWT_SECRET=your_super_secret_jwt_key_here

# Razorpay (get from https://dashboard.razorpay.com)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Email (Gmail example)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

# Twilio WhatsApp (get from https://console.twilio.com)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886

CLIENT_URL=http://localhost:3000
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

### Step 2 — Build and Start All Services

```bash
# From project root (new-prayuj-hotel/)
docker-compose up --build
```

This starts:
- MongoDB on port `27017`
- Backend API on port `5000`
- Frontend on port `3000`

### Step 3 — Access the Application

| Service   | URL                          |
|-----------|------------------------------|
| Frontend  | http://localhost:3000        |
| Backend   | http://localhost:5000/api    |
| MongoDB   | mongodb://localhost:27017    |

### Useful Docker Commands

```bash
# Run in background (detached)
docker-compose up --build -d

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop all services
docker-compose down

# Stop and remove volumes (wipes MongoDB data)
docker-compose down -v

# Rebuild a single service
docker-compose up --build backend

# Shell into backend container
docker exec -it prayuj-backend sh

# Shell into MongoDB container
docker exec -it prayuj-mongodb mongosh -u admin -p prayuj_secret
```

---

## API Endpoints

### Auth
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | /api/auth/register        | Register user        |
| POST   | /api/auth/login           | Login                |
| POST   | /api/auth/verify-otp      | Verify OTP           |
| POST   | /api/auth/logout          | Logout               |

### Rooms
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | /api/rooms                | Get all rooms        |
| GET    | /api/rooms/:id            | Get room by ID       |
| POST   | /api/rooms                | Create room (admin)  |
| PUT    | /api/rooms/:id            | Update room (admin)  |
| DELETE | /api/rooms/:id            | Delete room (admin)  |

### Bookings
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | /api/bookings             | Create booking       |
| GET    | /api/bookings/my          | User's bookings      |
| PUT    | /api/bookings/:id/cancel  | Cancel booking       |
| GET    | /api/bookings             | All bookings (admin) |

### Payments
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | /api/payments/order       | Create Razorpay order|
| POST   | /api/payments/verify      | Verify payment       |
| GET    | /api/payments             | Payment history      |

### Reviews
| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| POST   | /api/reviews              | Add review           |
| GET    | /api/reviews/room/:id     | Get room reviews     |
| DELETE | /api/reviews/:id          | Delete review        |

---

## Creating the First Admin User

After starting the app, register a normal user, then update their role in MongoDB:

```bash
docker exec -it prayuj-mongodb mongosh -u admin -p prayuj_secret

use prayuj_hotel
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

---

## Environment Variables Reference

| Variable                | Required | Description                        |
|-------------------------|----------|------------------------------------|
| PORT                    | Yes      | Backend port (default 5000)        |
| MONGO_URI               | Yes      | MongoDB connection string          |
| JWT_SECRET              | Yes      | Secret for signing JWT tokens      |
| RAZORPAY_KEY_ID         | Yes      | Razorpay API key                   |
| RAZORPAY_KEY_SECRET     | Yes      | Razorpay secret                    |
| EMAIL_USER              | Yes      | SMTP email address                 |
| EMAIL_PASS              | Yes      | SMTP password / app password       |
| TWILIO_ACCOUNT_SID      | No       | Twilio SID (WhatsApp notifications)|
| TWILIO_AUTH_TOKEN       | No       | Twilio auth token                  |
| TWILIO_WHATSAPP_FROM    | No       | Twilio WhatsApp sender number      |
| CLIENT_URL              | Yes      | Frontend URL for CORS              |

---

## Production Deployment Notes

1. Use a strong `JWT_SECRET` (32+ random characters)
2. Use Razorpay **live** keys in production (not test keys)
3. Set up a real SMTP service (SendGrid, AWS SES, etc.)
4. Use a managed MongoDB service (MongoDB Atlas) for production
5. Put Nginx in front as a reverse proxy
6. Enable HTTPS with Let's Encrypt

### Example Nginx config snippet:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location /api {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
