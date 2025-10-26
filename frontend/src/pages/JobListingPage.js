import React, { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "../components/JobCard";
import AddJobForm from "../components/AddJobForm";
import "./JobListingPage.css";

const JobListingPage = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/jobs");
      setJobs(res.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="job-page">
      <h1 className="title">Job Listings</h1>
      <AddJobForm onJobAdded={fetchJobs} />
      <div className="job-list">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default JobListingPage;
