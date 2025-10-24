from app import create_app, db
from app.models.user import User
from app.models.trip import Trip
from app.models.driver import DriverProfile
from app.models.payment import Payment, OTPVerification

app = create_app()

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)