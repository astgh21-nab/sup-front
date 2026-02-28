import React, { useState, useEffect } from "react";
import IssueDetail from "./IssueDetail";
import ticketService from "../services/ticketService";

function TicketPage({ ticketId }) {
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    ticketService.getAll().then(tickets => {
      const found = tickets.find(t => t.key === ticketId);
      setTicket(found);
    });
  }, [ticketId]);

  return <IssueDetail issue={ticket} />;
}

export default TicketPage;