import random

# Mock model for demonstration purposes since we don't have a huge dataset
# In a real scenario, we would load a scikit-learn model using pickle/joblib

CROP_DATABASE = {
    'Rice': {'water': 'High (1000-1500mm)', 'soil': 'Clay, Loamy', 'duration': '120-150 days', 'season': 'Kharif', 'tips': 'Maintain standing water (2-5 cm) during growth. Apply nitrogen in splits.', 'icon': '🌾'},
    'Wheat': {'water': 'Medium (450-650mm)', 'soil': 'Loamy, Clay', 'duration': '100-120 days', 'season': 'Rabi', 'tips': 'Needs cool weather for early growth and warm for ripening.', 'icon': '🌾'},
    'Maize': {'water': 'Medium (500-800mm)', 'soil': 'Sandy, Loamy', 'duration': '90-110 days', 'season': 'Kharif', 'tips': 'Avoid waterlogging at all stages. Ensure adequate phosphorus.', 'icon': '🌽'},
    'Cotton': {'water': 'Medium (700-1200mm)', 'soil': 'Black, Clay', 'duration': '150-180 days', 'season': 'Kharif', 'tips': 'Requires 210 frost-free days. Avoid excess irrigation.', 'icon': '🧵'},
    'Sugarcane': {'water': 'Very High (1500-2500mm)', 'soil': 'Loamy, Clay', 'duration': '10-18 months', 'season': 'Annual', 'tips': 'Heavy feeder. Needs frequent irrigation and weed control.', 'icon': '🎋'},
    'Groundnut': {'water': 'Low-Medium (500-700mm)', 'soil': 'Sandy, Loamy', 'duration': '100-120 days', 'season': 'Kharif', 'tips': 'Ensure well-drained soil for easy peg penetration.', 'icon': '🥜'},
    'Mustard': {'water': 'Low (200-400mm)', 'soil': 'Sandy, Loamy', 'duration': '100-120 days', 'season': 'Rabi', 'tips': 'Highly sensitive to waterlogging. Needs limited irrigation.', 'icon': '🌼'},
    'Soybean': {'water': 'Medium (450-700mm)', 'soil': 'Loamy, Clay', 'duration': '90-120 days', 'season': 'Kharif', 'tips': 'Ensure good drainage. Responds well to phosphorus.', 'icon': '🌿'}
}

def predict_crop(features):
    """
    Simulates a machine learning prediction based on features.
    Returns a list of top 3 recommended crops with scores and details.
    """
    season = features.get('season', 'Kharif')
    soil_type = features.get('soil_type', 'Loamy')
    water = features.get('water_availability', 50)
    
    # Filter matching crops based on simple heuristics to pretend it's a model
    possible_crops = []
    
    for crop, data in CROP_DATABASE.items():
        score = 60 # Base score
        
        # Match season
        if season == "Kharif" and data['season'] == 'Kharif':
            score += 20
        elif season == "Rabi" and data['season'] == 'Rabi':
            score += 20
        elif data['season'] == 'Annual':
            score += 15
            
        # Match soil conceptually
        if soil_type in data['soil']:
            score += 10
            
        # Water heuristic
        if water > 70 and "High" in data['water']:
            score += 10
        elif 30 <= water <= 70 and "Medium" in data['water']:
            score += 10
        elif water < 30 and "Low" in data['water']:
            score += 10
            
        # Add a little random noise for variance, capping at 99
        score += random.uniform(0, 5)
        score = min(99.5, score)
        
        possible_crops.append({
            'name': crop,
            'score': round(score, 1),
            'water': data['water'],
            'soil': data['soil'],
            'duration': data['duration'],
            'season': data['season'],
            'tips': data['tips'],
            'icon': data['icon']
        })
        
    # Sort and pick top 3
    possible_crops.sort(key=lambda x: x['score'], reverse=True)
    return possible_crops[:3]
