import { useEffect, useState } from "react";
import ticketService from "../services/ticketService";

function AdminDashboard() {
  const [totalTickets, setTotalTickets] = useState(0);
  const [openTickets, setOpenTickets] = useState(0);
  const [inProgressTickets, setInProgressTickets] = useState(0);
  const [doneTickets, setDoneTickets] = useState(0);

  useEffect(() => {
    // Fetch all tickets
    ticketService.getAll().then((tickets) => {
      setTotalTickets(tickets.length);

      setOpenTickets(tickets.filter(t => t.status === "OPEN").length);
      setInProgressTickets(tickets.filter(t => t.status === "IN_PROGRESS").length);
      setDoneTickets(tickets.filter(t => t.status === "DONE").length);
    });
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        maxWidth: "500px",
        margin: "0 auto",
        padding: "20px"
      }}
    >
      {/* Total Tickets */}
      <TicketRow label="ALL" count={totalTickets} color="#4B6CB7" showText={true} />

      {/* Status breakdown */}
      <TicketRow label="OPEN" count={openTickets} color="#FF6B6B" showText={false} />
      <TicketRow label="IN_PROGRESS" count={inProgressTickets} color="#FFA500" showText={false} />
      <TicketRow label="DONE" count={doneTickets} color="#4CAF50" showText={false} />
    </div>
  );
}

// Reusable row component
function TicketRow({ label, count, color, showText }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: color,
        padding: "20px",
        borderRadius: "10px",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "18px",
        width: "100%",
        boxSizing: "border-box",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}
    >
      <span>{label}{showText ? " Tickets" : ""}</span>
      <span>{count}</span>
    </div>
  );
}

export default AdminDashboard;
