import React, { useState } from "react";
import axios from "axios";
import "./AddJobForm.css";

const AddJobForm = ({ onJobAdded }) => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    job_type: "",
    tags: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:5000/add-job", formData);
      onJobAdded();
      setFormData({ title: "", company: "", location: "", job_type: "", tags: "" });
    } catch (error) {
      console.error("Error adding job:", error);
    }
  };

  return (
    <form className="add-job-form" onSubmit={handleSubmit}>
      <input type="text" name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} required />
      <input type="text" name="company" placeholder="Company" value={formData.company} onChange={handleChange} required />
      <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
      <input type="text" name="job_type" placeholder="Job Type (Full-time/Part-time)" value={formData.job_type} onChange={handleChange} required />
      <input type="text" name="tags" placeholder="Tags (comma separated)" value={formData.tags} onChange={handleChange} />
      <button type="submit">Add Job</button>
    </form>
  );
};

export default AddJobForm;
