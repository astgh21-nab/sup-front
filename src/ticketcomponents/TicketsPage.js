import React, { useState } from "react";

// Common styles
const cardStyle = {
  background: "#fff",
  borderRadius: "12px",
  padding: "26px 22px",
  border: "1px solid #d2d7e0",
  cursor: "pointer",
  position: "relative",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px",
};

const submitBtnStyle = {
  padding: "12px 18px",
  background: "#0B3D91",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
  marginTop: "10px"
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "18px",
  borderRadius: "10px",
  background: "#eef2ff",
  maxWidth: "600px",
  margin: "auto"
};

export default function TicketsPage() {
  const [activeTicket, setActiveTicket] = useState(null); // store which ticket is open

  // List of ticket types
  const tickets = [
    { id: "userAccess", title: "User Access", desc: "New users or access requests" },
    { id: "roleChange", title: "Role Change", desc: "Change user roles" },
    { id: "expense", title: "Expense", desc: "Expense reimbursement requests" },
    { id: "paymentInquiry", title: "Payment Inquiry", desc: "Questions about payments" },
    { id: "hardware", title: "Hardware", desc: "Laptop, monitor, devices" },
    { id: "softwareLicense", title: "Software License", desc: "Software license requests" },
    { id: "compliance", title: "Compliance", desc: "Internal compliance requests" },
    { id: "facilities", title: "Facilities", desc: "Office and equipment requests" },
    { id: "clientComplaint", title: "Client Complaint", desc: "Customer complaints or issues" },
    { id: "incident", title: "Incident", desc: "Technical incidents reporting" },
  ];

  // Submit handler
  const handleSubmit = (e, type) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log("Ticket submitted:", { type, ...data });
    alert(`${type} submitted successfully!`);
    setActiveTicket(null); // return to ticket list
  };

  // Form renderer
  const renderForm = (id) => {
    switch(id) {
      case "userAccess":
        return (
          <form style={formStyle} onSubmit={(e) => handleSubmit(e, "User Access")}>
            <label>Full Name:<input name="fullName" type="text" style={inputStyle} required /></label>
            <label>Department:<input name="department" type="text" style={inputStyle} required /></label>
            <label>Access Level:
              <select name="accessLevel" style={inputStyle}>
                <option>Read Only</option>
                <option>Editor</option>
                <option>Admin</option>
              </select>
            </label>
            <label>Urgency:
              <select name="urgency" style={inputStyle}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>Justification:<textarea name="justification" style={inputStyle} required></textarea></label>
            <button type="submit" style={submitBtnStyle}>Submit</button>
          </form>
        );
      case "roleChange":
        return (
          <form style={formStyle} onSubmit={(e) => handleSubmit(e, "Role Change")}>
            <label>User:<input name="user" type="text" style={inputStyle} required /></label>
            <label>Current Role:<input name="currentRole" type="text" style={inputStyle} required /></label>
            <label>New Role:<input name="newRole" type="text" style={inputStyle} required /></label>
            <label>Reason:<textarea name="reason" style={inputStyle} required></textarea></label>
            <button type="submit" style={submitBtnStyle}>Submit</button>
          </form>
        );
      case "expense":
        return (
          <form style={formStyle} onSubmit={(e) => handleSubmit(e, "Expense")}>
            <label>Employee Name:<input name="employee" type="text" style={inputStyle} required /></label>
            <label>Amount:<input name="amount" type="number" style={inputStyle} required /></label>
            <label>Expense Type:
              <select name="expenseType" style={inputStyle}>
                <option>Travel</option>
                <option>Supplies</option>
                <option>Other</option>
              </select>
            </label>
            <label>Description:<textarea name="description" style={inputStyle} required></textarea></label>
            <button type="submit" style={submitBtnStyle}>Submit</button>
          </form>
        );
      // Add other ticket forms similarly...
      default:
        return <p>Form not defined for this ticket.</p>;
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      {!activeTicket ? (
        <>
          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #0B3D91, #1E4DB7)",
            padding: "50px 20px",
            borderRadius: "14px",
            color: "#fff",
            textAlign: "center",
            marginBottom: "30px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
          }}>
            <h1 style={{ fontSize: "36px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px" }}>Asnada Assist</h1>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.85)", marginBottom: "24px" }}>Resolve your requests quickly and efficiently</p>
            <input placeholder="Search tickets..." style={{ width: "480px", maxWidth: "90%", padding: "14px 18px", borderRadius: "10px", border: "none", outline: "none", fontSize: "14px", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }} />
          </div>

          {/* Ticket Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
            {tickets.map(ticket => (
              <div key={ticket.id} style={cardStyle} onClick={() => setActiveTicket(ticket.id)}>
                <h3 style={{ margin: 0, color: "#0B3D91" }}>{ticket.title}</h3>
                <p style={{ marginTop: "6px", color: "#555", fontSize: "14px" }}>{ticket.desc}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <span onClick={() => setActiveTicket(null)} style={{ cursor: "pointer", color: "#0B3D91", fontWeight: "500", display: "inline-block", marginBottom: "18px" }}>← Back</span>
          {renderForm(activeTicket)}
        </>
      )}
    </div>
  );
}
