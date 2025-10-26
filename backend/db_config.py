# db_config.py
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os

db = SQLAlchemy()

def init_app():
    """Initialize Flask app and connect to the database"""
    app = Flask(__name__)

    # Get base directory of backend folder
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))

    # Define database path directly inside backend
    db_path = os.path.join(BASE_DIR, 'app.db')
    app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{db_path}"
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)

    # ✅ Ensure all tables are created before app runs
    with app.app_context():
        db.create_all()

    return app
