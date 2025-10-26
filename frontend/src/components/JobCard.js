import React from "react";
import "./JobCard.css";

const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <h2>{job.title}</h2>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.job_type}</p>
      <div className="tags">
        {job.tags.split(",").map((tag, index) => (
          <span key={index} className="tag">{tag.trim()}</span>
        ))}
      </div>
    </div>
  );
};

export default JobCard;
