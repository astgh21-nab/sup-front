import { issues } from './data.js';
import { renderIssueDetail } from './components/IssueDetailComponent.js';

const ticketId = new URLSearchParams(window.location.search).get("id");

const ticket = issues.find(i => i.key === ticketId);

const container = document.getElementById("issue-container");

if (!ticket) {
  container.innerHTML = "<h2>Ticket not found</h2>";
} else {
  renderIssueDetail(ticket, "issue-container");
}