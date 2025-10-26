from flask import Flask, jsonify, request
from flask_cors import CORS
from db_config import init_app, db
from models import Job

# Initialize Flask app with DB connection
app = init_app()
CORS(app)

@app.route('/')
def home():
    return jsonify({"message": "Backend is running successfully!"})

# Get all jobs
@app.route('/jobs', methods=['GET'])
def get_jobs():
    jobs = Job.query.all()
    return jsonify([job.serialize() for job in jobs])

# Add job manually
@app.route('/add-job', methods=['POST'])
def add_job():
    data = request.get_json()
    job = Job(
        title=data['title'],
        company=data['company'],
        location=data['location'],
        job_type=data.get('job_type', 'Full Time'),
        tags=data.get('tags', '')
    )
    db.session.add(job)
    db.session.commit()
    return jsonify({"message": "Job added successfully!"})

# Update job
@app.route('/update-job/<int:job_id>', methods=['PUT'])
def update_job(job_id):
    data = request.get_json()
    job = Job.query.get(job_id)
    if not job:
        return jsonify({"error": "Job not found"}), 404

    job.title = data['title']
    job.company = data['company']
    job.location = data['location']
    job.job_type = data['job_type']
    job.tags = data['tags']
    db.session.commit()
    return jsonify({"message": "Job updated successfully!"})

# Delete job
@app.route('/delete-job/<int:job_id>', methods=['DELETE'])
def delete_job(job_id):
    job = Job.query.get(job_id)
    if not job:
        return jsonify({"error": "Job not found"}), 404

    db.session.delete(job)
    db.session.commit()
    return jsonify({"message": "Job deleted successfully!"})

if __name__ == '__main__':
    app.run(debug=True)
