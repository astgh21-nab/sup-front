import React, { useState } from "react";
import "./TicketForm.css";

export default function TicketForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    type: "Bug",
    priority: "Low",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
    alert("Ticket submitted successfully!");
    setFormData({ title: "", type: "Bug", priority: "Low", description: "" });
  };

  return (
    <div className="ticket-form-container">
      <h2 className="ticket-form-title">Create New Ticket</h2>
      <form className="ticket-form" onSubmit={handleSubmit}>
        <label>
          Ticket Title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter ticket title"
            required
          />
        </label>

        <label>
          Ticket Type
          <select name="type" value={formData.type} onChange={handleChange}>
            <option>Bug</option>
            <option>Feature Request</option>
            <option>Improvement</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the issue..."
            rows="5"
            required
          ></textarea>
        </label>

        <button type="submit">Submit Ticket</button>
      </form>
    </div>
  );
}
