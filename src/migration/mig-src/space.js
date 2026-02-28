import { fetchIssues } from './api.js';
import { renderSpaceTable } from './components/SpaceTableComponent.js';

const params = new URLSearchParams(window.location.search);
const currentSpace = params.get("space") || "it";

const init = async () => {
  try {
    const issues = await fetchIssues(currentSpace);

    renderSpaceTable(
      issues,
      "issuesTable",
      "queueTitle",
      `${currentSpace} – All Tickets`
    );
  } catch (err) {
    console.error("Failed to load issues:", err);
    document.getElementById("issuesTable").innerHTML =
      "<tr><td colspan='5'>Failed to load issues</td></tr>";
  }
};

init();