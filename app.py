import os
from flask import Flask, render_template, request, redirect, url_for, session, flash
from models import init_db, register_user, authenticate_user, get_user_by_mobile, update_password
from ml_model import predict_crop

app = Flask(__name__)
app.secret_key = 'smart_crop_secret_key_123'
app.config['STATIC_FOLDER'] = 'static'

def safe_float(val, default=0.0):
    if not val:
        return default
    try:
        return float(val)
    except ValueError:
        return default

@app.route('/')
def home():
    if 'user_id' in session:
        return redirect(url_for('dashboard'))
    return render_template('home.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        full_name = request.form.get('full_name')
        mobile_number = request.form.get('mobile_number')
        state = request.form.get('state')
        district = request.form.get('district')
        password = request.form.get('password')
        
        if register_user(full_name, mobile_number, state, district, password):
            flash('Registration successful. Please login.', 'success')
            return redirect(url_for('login'))
        else:
            flash('Mobile number already registered.', 'danger')
            
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        mobile_number = request.form.get('mobile_number')
        password = request.form.get('password')
        
        user = authenticate_user(mobile_number, password)
        if user:
            session['user_id'] = user['id']
            session['full_name'] = user['full_name']
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid mobile number or password.', 'danger')
            
    return render_template('login.html')

@app.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    return render_template('dashboard.html', full_name=session.get('full_name'))

@app.route('/predict', methods=['POST'])
def predict():
    if 'user_id' not in session:
        return redirect(url_for('login'))
        
    # Get form data
    features = {
        'state': request.form.get('state'),
        'district': request.form.get('district'),
        'water_availability': safe_float(request.form.get('water_availability'), 0.0),
        'soil_color': request.form.get('soil_color'),
        'soil_type': request.form.get('soil_type'),
        'rainfall': safe_float(request.form.get('rainfall'), 0.0),
        'temperature': safe_float(request.form.get('temperature'), 25.0),
        'nitrogen': safe_float(request.form.get('nitrogen'), 0.0),
        'phosphorus': safe_float(request.form.get('phosphorus'), 0.0),
        'potassium': safe_float(request.form.get('potassium'), 0.0),
        'season': request.form.get('season')
    }
    
    predictions = predict_crop(features)
    
    return render_template('results.html', predictions=predictions, full_name=session.get('full_name'))

@app.route('/logout')
def logout():
    session.pop('user_id', None)
    session.pop('full_name', None)
    return redirect(url_for('login'))

@app.route('/forgot_password', methods=['GET', 'POST'])
def forgot_password():
    if request.method == 'POST':
        mobile_number = request.form.get('mobile_number')
        user = get_user_by_mobile(mobile_number)
        
        if user:
            # Simulate sending OTP (We'll store it in session for now and flash it for demo purposes)
            simulated_otp = '1234'
            session['reset_mobile'] = mobile_number
            session['reset_otp'] = simulated_otp
            flash(f'An OTP has been sent to {mobile_number}. (Simulated OTP: 1234)', 'success')
            return redirect(url_for('verify_otp'))
        else:
            flash('No account found with this mobile number.', 'danger')
            
    return render_template('forgot_password.html')

@app.route('/verify_otp', methods=['GET', 'POST'])
def verify_otp():
    if 'reset_mobile' not in session or 'reset_otp' not in session:
        flash('Session expired. Please request a new OTP.', 'danger')
        return redirect(url_for('forgot_password'))
        
    if request.method == 'POST':
        entered_otp = request.form.get('otp')
        if entered_otp == session['reset_otp']:
            session['otp_verified'] = True
            return redirect(url_for('reset_password'))
        else:
            flash('Invalid OTP. Please try again.', 'danger')
            
    return render_template('verify_otp.html')

@app.route('/reset_password', methods=['GET', 'POST'])
def reset_password():
    if not session.get('otp_verified') or 'reset_mobile' not in session:
        flash('Unauthorized access. Please verify OTP first.', 'danger')
        return redirect(url_for('forgot_password'))
        
    if request.method == 'POST':
        new_password = request.form.get('password')
        confirm_password = request.form.get('confirm_password')
        
        if new_password != confirm_password:
            flash('Passwords do not match.', 'danger')
            return render_template('reset_password.html')
            
        mobile_number = session['reset_mobile']
        if update_password(mobile_number, new_password):
            flash('Password reset successful! Please login with your new password.', 'success')
            # Clean up session
            session.pop('reset_mobile', None)
            session.pop('reset_otp', None)
            session.pop('otp_verified', None)
            return redirect(url_for('login'))
        else:
            flash('Failed to reset password. Please try again later.', 'danger')
            
    return render_template('reset_password.html')

if __name__ == '__main__':
    init_db()
    # ensure directories exist just in case
    os.makedirs('static/css', exist_ok=True)
    os.makedirs('static/js', exist_ok=True)
    os.makedirs('static/images', exist_ok=True)
    os.makedirs('templates', exist_ok=True)
    app.run(debug=True, port=5000)
