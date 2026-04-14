from datetime import datetime
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class UserAccount(db.Model):
    __bind_key__ = 'user_db'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(100))
    
    # --- AUTOMATED STORAGE COLUMNS ---
    os_info = db.Column(db.String(100))
    location = db.Column(db.String(255))
    login_time = db.Column(db.DateTime, default=datetime.utcnow)

class AdminAccount(db.Model):
    __bind_key__ = 'admin_db'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(100))
    
    # --- AUTOMATED STORAGE COLUMNS ---
    os_info = db.Column(db.String(100))
    location = db.Column(db.String(255))
    login_time = db.Column(db.DateTime, default=datetime.utcnow)