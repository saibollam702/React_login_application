from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, UserAccount, AdminAccount
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:root@localhost:5432/user_db'
app.config['SQLALCHEMY_BINDS'] = {
    'user_db':  'postgresql://postgres:root@localhost:5432/user_db',
    'admin_db': 'postgresql://postgres:root@localhost:5432/admin_db'
}
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Create tables if they don't exist
with app.app_context():
    db.create_all()

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    role = data.get('role')
    model = AdminAccount if role == 'admin' else UserAccount
    
    if model.query.filter((model.email == data.get('email')) | (model.phone == data.get('phone'))).first():
        return jsonify({"status": "error", "message": "Account already exists!"}), 400

    new_account = model(
        name=data.get('name'),
        phone=data.get('phone'),
        email=data.get('email'),
        password=data.get('password')
    )
    db.session.add(new_account)
    db.session.commit()
    return jsonify({"status": "success", "message": f"{role.capitalize()} Registered Successfully!"}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    role = data.get('role')
    identifier = data.get('email')  # React sends 'email' field as the identifier
    password = data.get('password')
    
    # Data sent from React frontend
    os_val = data.get('os', 'Unknown OS')
    loc_val = data.get('location', 'Unknown Location')

    model = AdminAccount if role == 'admin' else UserAccount
    
    # Verify User
    user = model.query.filter(
        ((model.email == identifier) | (model.phone == identifier)) & 
        (model.password == password)
    ).first()

    if user:
        # AUTOMATIC STORAGE LOGIC
        user.os_info = os_val
        user.location = loc_val
        user.login_time = datetime.utcnow() # Stamps the current UTC time
        
        db.session.commit() # Save changes to pgAdmin
        
        return jsonify({
            "status": "success", 
            "message": f"Welcome back, {user.name}!",
            "user_info": {
                "name": user.name,
                "last_login": user.login_time.strftime("%Y-%m-%d %H:%M:%S"),
                "detected_os": user.os_info
            }
        }), 200
    else:
        return jsonify({"status": "error", "message": "Invalid Credentials"}), 401

if __name__ == '__main__':
    app.run(debug=True, port=5000)