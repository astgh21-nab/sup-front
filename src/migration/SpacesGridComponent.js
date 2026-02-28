import React from "react";
import { useNavigate } from "react-router-dom"; // if using React Router

export default function SpacesGrid({ spaces }) {
  const navigate = useNavigate(); // React Router navigation

  const handleClick = (spaceId) => {
    // Navigate to space page
    navigate(`/space/${spaceId}`); 
  };

  return (
    <div className="spaces-container">
      {spaces.map((space) => (
        <div
          key={space.id}
          className="space-card"
          onClick={() => handleClick(space.id)}
          style={{
            cursor: "pointer",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            textAlign: "center",
            margin: "10px"
          }}
        >
          {space.name}
        </div>
      ))}
    </div>
  );
}