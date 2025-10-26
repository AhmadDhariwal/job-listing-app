from flask import Blueprint, jsonify, request
from models import Job, db

jobs_bp = Blueprint("jobs_bp", __name__)

# ✅ READ - get all jobs
@jobs_bp.route("/jobs", methods=["GET"])
def get_jobs():
    jobs = Job.query.all()
    return jsonify([
        {
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
            "job_type": job.job_type,
            "tags": job.tags,
        }
        for job in jobs
    ])

# ✅ CREATE - add new job
@jobs_bp.route("/add-job", methods=["POST"])
def add_job():
    data = request.get_json()
    new_job = Job(
        title=data["title"],
        company=data["company"],
        location=data["location"],
        job_type=data["job_type"],
        tags=data["tags"]
    )
    db.session.add(new_job)
    db.session.commit()
    return jsonify({"message": "✅ Job added successfully!"})

# ✅ UPDATE - update job by ID
@jobs_bp.route("/update-job/<int:id>", methods=["PUT"])
def update_job(id):
    data = request.get_json()
    job = Job.query.get(id)
    if not job:
        return jsonify({"error": "Job not found"}), 404

    job.title = data.get("title", job.title)
    job.company = data.get("company", job.company)
    job.location = data.get("location", job.location)
    job.job_type = data.get("job_type", job.job_type)
    job.tags = data.get("tags", job.tags)

    db.session.commit()
    return jsonify({"message": "✅ Job updated successfully!"})

# ✅ DELETE - delete job by ID
@jobs_bp.route("/delete-job/<int:id>", methods=["DELETE"])
def delete_job(id):
    job = Job.query.get(id)
    if not job:
        return jsonify({"error": "Job not found"}), 404

    db.session.delete(job)
    db.session.commit()
    return jsonify({"message": "🗑️ Job deleted successfully!"})
