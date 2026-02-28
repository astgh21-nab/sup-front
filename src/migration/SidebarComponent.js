import React, { useState } from "react";

export default function Sidebar({ spaces, onSelect }) {
  const [activeSpace, setActiveSpace] = useState(null);
  const [expandedSpaces, setExpandedSpaces] = useState({});

  const toggleSpace = (spaceName) => {
    setExpandedSpaces(prev => ({
      ...prev,
      [spaceName]: !prev[spaceName]
    }));
  };

  const handleItemClick = (space, filter) => {
    setActiveSpace(`${space}-${filter}`);
    onSelect(space, filter);
  };

  return (
    <div className="sidebar">
      {spaces.map((space) => (
        <div key={space.name} className="space">
          <h4 onClick={() => toggleSpace(space.name)}>{space.name}</h4>
          <ul className={expandedSpaces[space.name] ? "" : "hidden"}>
            {space.filters.map((filter) => {
              const itemKey = `${space.name}-${filter}`;
              return (
                <li
                  key={itemKey}
                  data-space={space.name}
                  data-filter={filter}
                  className={activeSpace === itemKey ? "active" : ""}
                  onClick={() => handleItemClick(space.name, filter)}
                >
                  {filter}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}