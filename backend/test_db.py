from db_config import init_app, db
from models import Job

app = init_app()

with app.app_context():
    jobs = Job.query.all()
    if not jobs:
        print("⚠️ No jobs found in database.")
    else:
        print(f"✅ Found {len(jobs)} jobs in database:")
        for job in jobs:
            print(f"- {job.id}: {job.title} at {job.company} ({job.location})")
