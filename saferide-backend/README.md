# SafeRide Backend API

Flask backend with PostgreSQL for SafeRide transportation platform.

## Setup

1. **Install Dependencies**
```bash
pip install -r requirements.txt
```

2. **Database Setup**
```bash
# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Create database
sudo -u postgres createdb saferide_db

# Create user
sudo -u postgres psql
CREATE USER saferide_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE saferide_db TO saferide_user;
```

3. **Environment Variables**
Update `.env` file with your credentials:
- Database URL
- JWT secret key
- M-Pesa API credentials
- Google Maps API key
- Twilio credentials

4. **Run Application**
```bash
python run.py
```

## API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/register` - Register new user
- `GET /api/auth/profile` - Get user profile

### Trips
- `POST /api/trips/request` - Request new trip
- `POST /api/trips/calculate-fare` - Calculate fare estimate
- `GET /api/trips/my-trips` - Get user's trips
- `GET /api/trips/<id>` - Get specific trip
- `POST /api/trips/<id>/accept` - Accept trip (driver)
- `POST /api/trips/<id>/complete` - Complete trip
- `GET /api/trips/available` - Get available trips (driver)

### Payments
- `POST /api/payments/initiate-mpesa` - Start M-Pesa payment
- `GET /api/payments/check-status/<id>` - Check payment status
- `POST /api/payments/mpesa/callback` - M-Pesa callback
- `GET /api/payments/trip/<id>/payments` - Get trip payments

### Drivers
- `POST /api/drivers/apply` - Apply as driver
- `GET /api/drivers/profile` - Get driver profile
- `POST /api/drivers/update-location` - Update location
- `POST /api/drivers/toggle-availability` - Toggle availability

## External APIs

### M-Pesa Daraja API
- STK Push for payments
- Payment status queries
- Callback handling

### Google Maps API
- Geocoding addresses
- Distance matrix calculations
- Fare estimation

### Twilio SMS
- OTP verification
- SMS notifications

## Database Schema

- **users** - User accounts and profiles
- **trips** - Trip requests and details
- **driver_profiles** - Driver information and status
- **payments** - Payment records and M-Pesa data
- **otp_verifications** - OTP codes for phone verification

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Phone number verification
- Role-based access control
- CORS enabled for frontend integration