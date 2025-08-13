import React from "react";

export default function ClientCard({ name, url, status, description }) {
  return (
    <div className="client-card" style={{
      background: "rgba(255,255,255,0.10)",
      borderRadius: 14,
      boxShadow: "0 4px 16px rgba(33,33,33,0.13)",
      padding: 28,
      margin: 12,
      minWidth: 260,
      maxWidth: 320,
      flex: "1 1 260px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      backdropFilter: "blur(2px)",
      border: "1.5px solid rgba(255,255,255,0.18)"
    }}>
      <h4 style={{ fontWeight: 700, color: "#fff", marginBottom: 8, textAlign: "center", letterSpacing: 0.5 }}>{name}</h4>
      <span style={{ color: status === "ACTIVE" ? "#43a047" : "#aaa", fontWeight: 600, marginBottom: 8 }}>{status}</span>
      <p style={{ fontSize: "0.98rem", color: "#e3f2fd", textAlign: "center", marginBottom: 16 }}>{description}</p>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-small" style={{ fontWeight: 600, color: "#fff", background: "#1976d2", borderRadius: 6, padding: "8px 18px", textDecoration: "none", marginTop: 8 }}>
          Visit Site
        </a>
      )}
    </div>
  );
}
