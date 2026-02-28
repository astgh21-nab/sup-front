import React from "react";
import { useNavigate } from "react-router-dom"; // for client-side navigation

export default function SpaceTable({ issues, title }) {
  const navigate = useNavigate();

  const handleTicketClick = (key) => {
    navigate(`/ticket/${key}`); // navigate to ticket page
  };

  return (
    <div>
      <h2>{title}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Key</th>
            <th>Summary</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Reporter</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue.key}>
              <td>
                <span
                  className="ticket-link"
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => handleTicketClick(issue.key)}
                >
                  {issue.key}
                </span>
              </td>
              <td>{issue.summary}</td>
              <td>{issue.status}</td>
              <td>{issue.assignee || "Unassigned"}</td>
              <td>{issue.reporter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}