import requests
import os

def geocode_address(address):
    api_key = os.getenv('GOOGLE_MAPS_API_KEY')
    if not api_key:
        return None
    
    url = f"https://maps.googleapis.com/maps/api/geocode/json"
    params = {
        'address': address,
        'key': api_key
    }
    
    response = requests.get(url, params=params)
    data = response.json()
    
    if data['status'] == 'OK' and data['results']:
        location = data['results'][0]['geometry']['location']
        return {'lat': location['lat'], 'lng': location['lng']}
    
    return None

def calculate_distance_and_fare(pickup_coords, dropoff_coords):
    if not pickup_coords or not dropoff_coords:
        # Fallback calculation
        distance_km = 10.0
        duration_min = 25
        fare = 200 + (distance_km * 15)
        return distance_km, duration_min, fare
    
    api_key = os.getenv('GOOGLE_MAPS_API_KEY')
    if not api_key:
        # Fallback calculation
        distance_km = 10.0
        duration_min = 25
        fare = 200 + (distance_km * 15)
        return distance_km, duration_min, fare
    
    url = "https://maps.googleapis.com/maps/api/distancematrix/json"
    params = {
        'origins': f"{pickup_coords['lat']},{pickup_coords['lng']}",
        'destinations': f"{dropoff_coords['lat']},{dropoff_coords['lng']}",
        'units': 'metric',
        'key': api_key
    }
    
    response = requests.get(url, params=params)
    data = response.json()
    
    if data['status'] == 'OK' and data['rows']:
        element = data['rows'][0]['elements'][0]
        if element['status'] == 'OK':
            distance_m = element['distance']['value']
            duration_s = element['duration']['value']
            
            distance_km = distance_m / 1000
            duration_min = duration_s / 60
            
            # Fare calculation: Base fare + per km rate
            base_fare = 200
            per_km_rate = 15
            fare = base_fare + (distance_km * per_km_rate)
            
            return round(distance_km, 2), round(duration_min), round(fare)
    
    # Fallback
    distance_km = 10.0
    duration_min = 25
    fare = 200 + (distance_km * 15)
    return distance_km, duration_min, fare