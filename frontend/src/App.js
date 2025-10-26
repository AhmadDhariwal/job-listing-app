import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    company: "",
    location: "",
    job_type: "",
    tags: "",
  });
  const [message, setMessage] = useState(""); // ✅ For success/error messages
  const [messageType, setMessageType] = useState(""); // "success" or "error"

  // Fetch all jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    fetch("http://127.0.0.1:5000/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch(() => showMessage("Failed to load jobs", "error"));
  };

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 2500);
  };

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update job
  const handleSubmit = (e) => {
    e.preventDefault();

    const method = form.id ? "PUT" : "POST";
    const url = form.id
      ? `http://127.0.0.1:5000/update-job/${form.id}`
      : "http://127.0.0.1:5000/add-job";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        showMessage(data.message);
        setForm({
          id: null,
          title: "",
          company: "",
          location: "",
          job_type: "",
          tags: "",
        });
        fetchJobs();
      })
      .catch(() => showMessage("Error saving job", "error"));
  };

  // Delete job
  const handleDelete = (id) => {
    fetch(`http://127.0.0.1:5000/delete-job/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        showMessage(data.message);
        setJobs(jobs.filter((job) => job.id !== id));
      })
      .catch(() => showMessage("Error deleting job", "error"));
  };

  // Edit job
  const handleEdit = (job) => {
    setForm(job);
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to form
  };

  return (
    <div className="app-container">
      <h1 className="title">Job Listings</h1>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      <form className="job-form" onSubmit={handleSubmit}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job Title"
          required
        />
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company"
          required
        />
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          required
        />
        <input
          name="job_type"
          value={form.job_type}
          onChange={handleChange}
          placeholder="Job Type"
          required
        />
        <input
          name="tags"
          value={form.tags}
          onChange={handleChange}
          placeholder="Tags (comma separated)"
          required
        />

        <button type="submit">
          {form.id ? "Update Job" : "Add Job"}
        </button>
      </form>

      <div className="job-list">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h2>{job.title}</h2>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Type:</strong> {job.job_type}</p>
              <p><strong>Tags:</strong> {job.tags}</p>

              <div className="actions">
                <button
                  onClick={() => handleDelete(job.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleEdit(job)}
                  className="edit-btn"
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-jobs">No jobs available yet.</p>
        )}
      </div>
    </div>
  );
}

export default App;
