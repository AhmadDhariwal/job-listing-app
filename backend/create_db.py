# create_db.py
from db_config import init_app, db

app = init_app()

with app.app_context():
    db.create_all()
    print("✅ Database created successfully!")
