# SafeRide - Ride Sharing Platform

A comprehensive ride-sharing platform built with React (Vite) frontend and Flask backend, featuring real-time trip management, M-Pesa payments, and JWT authentication.

## 🚀 Features

- **JWT Authentication** - Email/password and phone OTP login
- **Real M-Pesa Integration** - Safaricom Daraja API with STK Push
- **Interactive Maps** - OpenStreetMap/Leaflet with Nairobi locations
- **Trip Management** - Complete booking and tracking system
- **Role-based Access** - Rider, Driver, and Admin dashboards
- **Professional UI** - Modern design with gradient buttons and animations

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Lucide React (Icons)
- Leaflet (Maps)
- Context API (State Management)

### Backend
- Flask with SQLAlchemy
- Flask-JWT-Extended
- SQLite Database
- M-Pesa Daraja API
- Flask-CORS

## 📁 Project Structure

```
saferide-project/
├── saferide-vite/          # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React contexts
│   │   └── services/      # API services
│   └── package.json
├── saferide-backend/       # Flask Backend
│   ├── app/
│   │   ├── models/        # Database models
│   │   ├── routes/        # API endpoints
│   │   └── utils/         # Utility functions
│   ├── migrations/        # Database migrations
│   └── requirements.txt
└── README.md
```

## 🚀 Quick Start

### Backend Setup
```bash
cd saferide-backend
pip install -r requirements.txt
flask db upgrade
python run.py
```

### Frontend Setup
```bash
cd saferide-vite
npm install
npm run dev
```

## 🔑 Environment Variables

Create `.env` file in `saferide-backend/`:
```
DATABASE_URL=sqlite:///saferide.db
JWT_SECRET_KEY=your-secret-key
MPESA_CONSUMER_KEY=your-mpesa-key
MPESA_CONSUMER_SECRET=your-mpesa-secret
```

## 👥 Team Structure

- **Member 1**: Trip Management (Backend: trips.py, Frontend: RequestTrip.jsx)
- **Member 2**: Driver & Auth (Backend: drivers.py, Frontend: Driver.jsx)
- **Member 3**: Payment & Users (Backend: payments.py, Frontend: PaymentModal.jsx)
- **Member 4**: Admin & Infrastructure (Backend: admin.py, Frontend: AdminDashboard.jsx)

## 🌍 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/send-otp` - Send phone OTP
- `POST /api/auth/verify-otp` - Verify OTP

### Trips
- `POST /api/trips/request` - Request new trip
- `GET /api/trips/my-trips` - Get user trips
- `POST /api/trips/calculate-fare` - Calculate trip fare

### Payments
- `POST /api/payments/initiate-mpesa` - Start M-Pesa payment
- `GET /api/payments/check-status/:id` - Check payment status

## 📱 M-Pesa Integration

Test with sandbox credentials:
- **Test Numbers**: 254708374149, 254711111111
- **Business Shortcode**: 174379
- **Environment**: Sandbox

## 🗺️ Map Integration

Predefined Nairobi locations:
- Westlands, CBD, Karen, Kilimani
- Kasarani, Eastlands, Kileleshwa
- Lavington, Parklands, South B/C
- Donholm, Embakasi, Langata

## 🔐 Security Features

- JWT token authentication
- Bcrypt password hashing
- CORS protection
- Input validation
- SQL injection prevention

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📞 Support

For support, email team@saferide.com or create an issue on GitHub.