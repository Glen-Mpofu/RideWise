import requests
import sys
import json

from math import radians, sin, cos, sqrt, atan2

# Constants
AVERAGE_SPEED_KMPH = 93.3  # Approx. average speed on South African roads

# UberX Pricing (ZAR)
UBER_BASE_FARE = 5.00
UBER_COST_PER_KM = 6.00
UBER_COST_PER_MIN = 0.75

# Bolt Pricing (ZAR)
BOLT_BASE_FARE = 4.00
BOLT_COST_PER_KM = 5.50
BOLT_COST_PER_MIN = 0.70

# Lyft Pricing (approximate converted to ZAR for parity)
LYFT_BASE_FARE = 6.00
LYFT_COST_PER_KM = 6.50
LYFT_COST_PER_MIN = 0.80

# Haversine distance calculation
def haversine_distance(lat1, lon1, lat2, lon2):
    R = 6371  # Earth radius in km
    dlat = radians(lat2 - lat1)
    dlon = radians(lon2 - lon1)
    a = sin(dlat / 2)**2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(dlon / 2)**2
    c = 2 * atan2(sqrt(a), sqrt(1 - a))
    return R * c

# Convert location name to coordinates using Nominatim
def geocode_location(location_name):
    url = "https://nominatim.openstreetmap.org/search"
    params = {
        "q": location_name,
        "format": "json",
        "limit": 1
    }
    headers = {
        "User-Agent": "RideWiseApp (mgthades2004@gmail.com)"
    }
    response = requests.get(url, params=params, headers=headers)
    data = response.json()
    if not data:
        raise ValueError(f"Location not found: {location_name}")
    return float(data[0]['lat']), float(data[0]['lon'])

# Fare estimation functions
def estimate_uber_fare(distance_km, duration_min):
    return round(UBER_BASE_FARE + (distance_km * UBER_COST_PER_KM) + (duration_min * UBER_COST_PER_MIN), 2)

def estimate_bolt_fare(distance_km, duration_min):
    return round(BOLT_BASE_FARE + (distance_km * BOLT_COST_PER_KM) + (duration_min * BOLT_COST_PER_MIN), 2)

def estimate_lyft_fare(distance_km, duration_min):
    return round(LYFT_BASE_FARE + (distance_km * LYFT_COST_PER_KM) + (duration_min * LYFT_COST_PER_MIN), 2)

# Master function to estimate all fares
def estimate_fares(pickup, destination):
    lat1, lon1 = geocode_location(pickup)
    lat2, lon2 = geocode_location(destination)

    distance_km = haversine_distance(lat1, lon1, lat2, lon2)
    duration_min = (distance_km / AVERAGE_SPEED_KMPH) * 60

    uber_fare = estimate_uber_fare(distance_km, duration_min)
    bolt_fare = estimate_bolt_fare(distance_km, duration_min)
    lyft_fare = estimate_lyft_fare(distance_km, duration_min)

    fares = {
        "UberX": uber_fare,
        "Bolt": bolt_fare,
        "Lyft": lyft_fare
    }

    cheapest = min(fares, key=fares.get)

    return {
        "distance_km": round(distance_km, 2),
        "duration_min": round(duration_min, 2),
        "uber_fare": f"R{uber_fare}",
        "bolt_fare": f"R{bolt_fare}",
        "lyft_fare": f"R{lyft_fare}",
        "cheapest": cheapest
    }
if __name__ == "__main__":
    try:
        pickup = sys.argv[1]
        destination = sys.argv[2]
        results = estimate_fares(pickup, destination)
        print(json.dumps(results))  # Print raw JSON for Node.js to parse
    except Exception as e:
        error_response = { "error": str(e) }
        print(json.dumps(error_response))
        sys.exit(1)
