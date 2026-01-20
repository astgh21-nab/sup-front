// This is mock ticket data
let tickets = [
  { id: 1, title: "Bug in login", status: "OPEN" },
  { id: 2, title: "UI issue", status: "IN_PROGRESS" },
  { id: 3, title: "Feature request", status: "OPEN" },
  { id: 4, title: "API error", status: "DONE" },
  { id: 5, title: "Database bug", status: "OPEN" }
];

const getAll = () => {
  return Promise.resolve(tickets);
};

const getByStatus = (status) => {
  return Promise.resolve(tickets.filter(t => t.status === status));
};

export default {
  getAll,
  getByStatus
};
