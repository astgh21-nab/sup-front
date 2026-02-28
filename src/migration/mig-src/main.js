import { issues } from './data.js';
import { initSidebar } from './components/SidebarComponent.js';
import { renderSpaceTable } from './components/SpaceTableComponent.js';

let currentSpace = "it";
let currentFilter = "all";

// Render filtered issues
const render = () => {
  const filtered = issues
    .filter(i => i.space === currentSpace)
    .filter(i => currentFilter === "all" || i.status === "Open");

  renderSpaceTable(
    filtered,
    "issuesTable",
    "queueTitle",
    `${currentSpace} – ${currentFilter === 'all' ? 'All Tickets' : 'All Open'}`
  );
};

// Initialize sidebar and attach callback
initSidebar((space, filter) => {
  currentSpace = space;
  currentFilter = filter;
  render();
});

// Initial render
render();