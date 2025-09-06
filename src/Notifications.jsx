import React from "react";

const Notifications = ({ notifications }) => {
  return (
    <div
      style={{
        position: "fixed",
        right: "10px",
        bottom: "10px",
        width: "250px",
        maxHeight: "400px",
        overflowY: "auto",
        backgroundColor: "#fff",
        boxShadow: "0 0 5px #ccc",
        borderRadius: "5px",
        padding: "10px",
      }}
    >
      {notifications.map((n, i) => (
        <div key={i} style={{ borderBottom: "1px solid #ddd", padding: "5px 0" }}>
          <strong>{n.sender}</strong>: {n.message}
        </div>
      ))}
    </div>
  );
};

export default Notifications;
